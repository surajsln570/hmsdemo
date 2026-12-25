import type { NextAuthConfig } from "next-auth"
import { UserRole } from "@/lib/mock-data/users"
export const authConfig: NextAuthConfig = {
    pages: {
        signIn: "/login",
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user
            const role = auth?.user?.role

            const roleHome: Record<string, string> = {
                admin: "/dashboard/admin",
                doctor: "/dashboard/doctor",
                nurse: "/dashboard/nurse",
                pharmacist: "/dashboard/pharmacist",
            }

            const isLoginPage = nextUrl.pathname === "/login"
            const isDashboard = nextUrl.pathname.startsWith("/dashboard")

            if (isDashboard) {
                if (!isLoggedIn) return false

                const pathRole = nextUrl.pathname.split("/")[2]
                if (pathRole && pathRole !== role) {
                    return Response.redirect(new URL(roleHome[role as string], nextUrl))
                }
                return true
            }

            if (isLoginPage && isLoggedIn) {
                return Response.redirect(new URL(roleHome[role as string], nextUrl))
            }

            return true
        },
        jwt({ token, user }) {
            if (user) {
                token.id = user.id
                token.role = user.role
            }
            return token
        },
        session({ session, token }) {
            if (session.user) {
                session.user.id = token.id as string
                session.user.role = token.role as UserRole
            }
            return session
        },
    },
    providers: [],
}
