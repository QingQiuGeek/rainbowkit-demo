import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import {
	arbitrum,
	base,
	mainnet,
	optimism,
	polygon,
	sepolia,
} from 'wagmi/chains';
import { http } from 'wagmi';

export const config = getDefaultConfig({
	appName: 'RainbowKit App',
	projectId: process.env.NEXT_PUBLIC_PROJECT_ID ?? '',
	chains: [
		// 使用 iconUrl 和 iconBackground 属性自定义每个链的图标和背景。
		// {
		// 	...mainnet,
		// 	iconBackground: '#ede6e6',
		// 	iconUrl:
		// 		'https://github.com/QingQiuGeek/imgRepo/blob/main/picGo/202506011434018.jpg',
		// },
		mainnet,
		...(process.env.NEXT_PUBLIC_ENABLE_TESTNETS === 'true' ? [sepolia] : []),
		polygon,
		optimism,
		arbitrum,
		base,
	],
	ssr: true,
	// 通过 RPC 节点获取链上信息， RPC 节点可以用公共或者通过像 Alchemy 或 QuickNode 这样的服务购买 RPC 提供商的访问权限
	// transports 是处理发送 JSON-RPC 请求到以太坊节点提供商（如 Alchemy、 Infura 等）的网络中间层
	transports: {
		[mainnet.id]: http('https://eth-mainnet.g.alchemy.com/v2/...'),
		[sepolia.id]: http('https://eth-sepolia.g.alchemy.com/v2/...'),
	},
});
