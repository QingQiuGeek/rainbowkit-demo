import '../styles/Home.module.css';
import '@rainbow-me/rainbowkit/styles.css';
import type { AppProps } from 'next/app';
import type { FC } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider } from 'wagmi';
import { RainbowKitProvider, darkTheme, Locale } from '@rainbow-me/rainbowkit';
import { RainbowKitSiweNextAuthProvider } from '@rainbow-me/rainbowkit-siwe-next-auth';
import { config } from '../wagmi';
import { SessionProvider } from 'next-auth/react';
import type { Session } from 'next-auth';
import { useRouter } from 'next/router';

const client = new QueryClient();

const CustomAvatar: FC<{
	address: string;
	ensImage?: string | null;
	size: number;
}> = ({ address, ensImage, size }) => {
	if (ensImage) {
		return (
			<img
				src={ensImage}
				alt={address}
				style={{ width: size, height: size, borderRadius: 999 }}
			/>
		);
	}

	return (
		<div
			style={{
				width: size,
				height: size,
				borderRadius: 999,
				display: 'grid',
				placeItems: 'center',
				background: '#222',
				color: '#fff',
				fontSize: Math.max(10, Math.floor(size * 0.4)),
			}}
		>
			{address.slice(2, 4).toUpperCase()}
		</div>
	);
};

function MyApp({ Component, pageProps }: AppProps) {
	const { locale } = useRouter() as { locale: Locale };

	return (
		<WagmiProvider config={config}>
			{/* 1. 管理网站登录态。提供 NextAuth 的登录会话上下文给整个 React 树， useSession() 才能拿到 authenticated/loading/unauthenticated 状态。
				2. 负责会话拉取与同步：初始 session 注入、窗口焦点切换时刷新、跨标签页同步、可选轮询刷新。 */}
			<SessionProvider
				// 不做定时轮询
				refetchInterval={0}
				// 用服务端注入的初始会话
				session={pageProps.session}
			>
				<QueryClientProvider client={client}>
					{/* 把 RainbowKit 的钱包认证流程，桥接到 NextAuth 的 SIWE 登录流程 ，钱包签名即为登录 */}
					{/* 利用 RainbowKitSiweNextAuthProvider，当用户连接他们的钱包时，他们将需要通过签名消息进行身份验证 */}
					<RainbowKitSiweNextAuthProvider>
						<RainbowKitProvider
							initialChain={11155111}
							// en-US
							// locale='zh-CN'
							locale={locale}
							modalSize='wide'
							// 显示最近的交易记录。所有交易都保存在本地存储中，必须手动注册到 RainbowKit 中才能显示。
							showRecentTransactions={true}
							coolMode
							// theme={darkTheme()}
							theme={darkTheme({
								accentColor: '#7b3fe4',
								accentColorForeground: 'white',
								borderRadius: 'small',
								fontStack: 'system',
								overlayBlur: 'small',
							})}
							avatar={CustomAvatar}
							appInfo={{
								appName: 'RainbowKit App',
								learnMoreUrl: 'https://rainbowkit.com',
								disclaimer: ({ Text, Link }) => (
									<Text>
										连接钱包即表示你同意 <Link href='/terms'> 服务条款 </Link>。
									</Text>
								),
							}}
						>
							<Component {...pageProps} />
						</RainbowKitProvider>
					</RainbowKitSiweNextAuthProvider>
				</QueryClientProvider>
			</SessionProvider>
		</WagmiProvider>
	);
}

export default MyApp;
