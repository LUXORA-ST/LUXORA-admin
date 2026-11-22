import { createHmac, timingSafeEqual } from 'node:crypto'
import { createServerFn } from '@tanstack/react-start'
import { deleteCookie, getCookie, setCookie } from '@tanstack/react-start/server'
import {
  adminSessionSchema,
  loginSchema,
  passwordUpdateInputSchema,
  profileFormSchema,
} from '#/schemas/auth-schema'
import { ApiError } from '#/services/api-error'
import { demoCredentials } from '#/services/mock/mock-admin'
import {
  changeAdminPassword,
  getAdminUser,
  updateAdminProfile,
} from '#/services/mock/mock-db'
import type { AdminSession } from '#/types/admin'

const SESSION_COOKIE = 'luxora_admin_session'
const SESSION_TTL_SECONDS = 60 * 60 * 8

function getSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET || 'luxora-admin-dev-session-secret'
  )
}

function sign(payload: string): string {
  return createHmac('sha256', getSecret()).update(payload).digest('base64url')
}

function createToken(session: AdminSession): string {
  const payload = Buffer.from(JSON.stringify(session), 'utf8').toString(
    'base64url',
  )
  return `${payload}.${sign(payload)}`
}

function readToken(token: string): AdminSession | null {
  const [payload, signature] = token.split('.')
  if (!payload || !signature) return null

  const expected = sign(payload)
  const expectedBuffer = Buffer.from(expected)
  const signatureBuffer = Buffer.from(signature)

  if (
    expectedBuffer.length !== signatureBuffer.length ||
    !timingSafeEqual(expectedBuffer, signatureBuffer)
  ) {
    return null
  }

  try {
    const raw = Buffer.from(payload, 'base64url').toString('utf8')
    const parsed: unknown = JSON.parse(raw)
    const result = adminSessionSchema.safeParse(parsed)
    if (!result.success) return null
    if (new Date(result.data.expiresAt).getTime() <= Date.now()) return null
    return result.data
  } catch {
    return null
  }
}

function readSession(): AdminSession | null {
  const token = getCookie(SESSION_COOKIE)
  if (!token) return null
  return readToken(token)
}

function writeSession(session: AdminSession): void {
  setCookie(SESSION_COOKIE, createToken(session), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  })
}

function buildSession(): AdminSession {
  return {
    user: getAdminUser(),
    expiresAt: new Date(
      Date.now() + SESSION_TTL_SECONDS * 1000,
    ).toISOString(),
  }
}

export const loginFn = createServerFn({ method: 'POST' })
  .validator(loginSchema)
  .handler(async ({ data }) => {
    const emailMatches =
      data.email.trim().toLowerCase() ===
      demoCredentials.email.trim().toLowerCase()
    const passwordMatches = data.password === demoCredentials.password

    if (!emailMatches || !passwordMatches) {
      throw new ApiError(
        'Incorrect email or password.',
        401,
        'invalid_credentials',
      )
    }

    const session = buildSession()
    writeSession(session)
    return session
  })

export const sessionFn = createServerFn({ method: 'GET' }).handler(async () => {
  return readSession()
})

export const logoutFn = createServerFn({ method: 'POST' }).handler(async () => {
  deleteCookie(SESSION_COOKIE, { path: '/' })
  return { success: true as const }
})

export const updateProfileFn = createServerFn({ method: 'POST' })
  .validator(profileFormSchema)
  .handler(async ({ data }) => {
    const current = readSession()
    if (!current) {
      throw new ApiError('Your session has expired.', 401, 'session_expired')
    }

    const user = updateAdminProfile(data)
    writeSession({ user, expiresAt: current.expiresAt })
    return user
  })

export const changePasswordFn = createServerFn({ method: 'POST' })
  .validator(passwordUpdateInputSchema)
  .handler(async ({ data }) => {
    const current = readSession()
    if (!current) {
      throw new ApiError('Your session has expired.', 401, 'session_expired')
    }

    changeAdminPassword(data.currentPassword, data.newPassword)
    return { success: true as const }
  })
