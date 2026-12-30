import { ReactNode } from "react"
import { NavigationFrame } from "@/components/NavigationFrame"
import { StyledComponentsRegistry } from "@/components/StyledComponentsRegistry"
import { UserLoader } from "@/components/UserLoader"
import { CookiesProvider } from "@/providers/CookiesProvider"
import { DM_Serif_Display, Inter } from "next/font/google"
import { Suspense } from "react"

type RootProps = {
    children: ReactNode
}

const DMSerifDiplayFont = DM_Serif_Display({
	subsets: ["latin"],
	weight: "400",
	style: ["normal", "italic"],
	variable: "--dm-serif-display-font"
})

const InterFont = Inter({
	subsets: ["latin"],
	variable: "--inter-font"
})

export const Root = ({ children }: RootProps) => {
    return (
        <html
			lang="en"
			className={`${DMSerifDiplayFont.variable} ${InterFont.variable}`}
		>
		<body>
			<StyledComponentsRegistry>
				<CookiesProvider>
					<Suspense fallback={null}>
						<UserLoader>
							<NavigationFrame>
								{children}
							</NavigationFrame>
						</UserLoader>
					</Suspense>
				</CookiesProvider>
			</StyledComponentsRegistry>
		</body>
		</html>
    )
}