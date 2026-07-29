import { authMiddleware, redirectToSignIn } from "@clerk/nextjs";
import { NextResponse } from "next/server";

// Eğer bazı sayfaları herkese açık (public) yapmak isterseniz authMiddleware({ publicRoutes: ["/"] }) kullanabilirsiniz.
export default authMiddleware({
  // Ana sayfamız, login sayfamız ve test sayfalarımız (paylaşım için) public
  publicRoutes: ["/", "/login", "/labs/(.*)"],
  // Sistem saati senkronizasyon hatalarını (Clock skew detected) önlemek için 5 dakikalık tolerans
  clockSkewInMs: 1000 * 60 * 5,
  
  afterAuth(auth, req, evt) {
    // Kullanıcı GİRİŞ YAPMIŞSA ve ana sayfaya (/) veya (/login) sayfasına girmeye çalışıyorsa
    // Onu otomatik olarak Dashboard'a yönlendir (SaaS standartı)
    if (auth.userId && (req.nextUrl.pathname === "/" || req.nextUrl.pathname === "/login")) {
      const dashboardUrl = new URL("/dashboard", req.url);
      return NextResponse.redirect(dashboardUrl);
    }

    // Public sayfalara erişime izin ver
    if (auth.isPublicRoute) {
      return NextResponse.next();
    }

    // Kullanıcı GİRİŞ YAPMAMIŞSA ve public olmayan bir sayfaya (Örn: /dashboard) girmeye çalışıyorsa
    // Onu güvenli bir şekilde Clerk login sayfasına yönlendir
    if (!auth.userId && !auth.isPublicRoute) {
      return redirectToSignIn({ returnBackUrl: req.url });
    }
  }
});

export const config = {
  matcher: ['/((?!.*\\..*|_next).*)', '/', '/(api|trpc)(.*)'],
};
