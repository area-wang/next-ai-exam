import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
	title: "智能试题生成平台 - AI驱动的个性化学习",
	description: "为1-9年级学生提供AI智能试题生成、自动阅卷、错题管理和学习分析服务",
	keywords: ["试题生成", "在线考试", "智能阅卷", "错题本", "学习分析", "AI教育"],
	manifest: "/manifest.json",
	themeColor: "#0D9488",
	viewport: {
		width: "device-width",
		initialScale: 1,
		maximumScale: 1,
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="zh-CN">
			<body className="antialiased">{children}</body>
		</html>
	);
}
