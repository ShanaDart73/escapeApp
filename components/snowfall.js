"use client"

import { useEffect, useState } from "react";

const snowflake = [
	{ id: Number },
	{ left: Number },
	{ size: Number },
	{ duration: Number },
	{ delay: Number },
	{ opacity: Number },
	{ drift: Number }
];

export default function Snowfall() {
	const [flakes, setFlakes] = useState(snowflake);

	useEffect(() => {
		const isMobile = window.innerWidth < 768;
		const count = isMobile ? 35 : 80;
		const snowflakes = Array.from({ length: count }, (_, i) => ({
			id:i,
			left: Math.random() * 100,
			size: Math.random() * 5 + 2,
			duration: Math.random() * 10 + 25,
			delay: Math.random() * -20,
			opacity: Math.random() * 0.6 + 0.3,
			drift: Math.random() * 100 - 50,
		}));

		setFlakes(snowflakes);
	}, []);

	return (
		<div className="r"
		     aria-hidden="true"
		>
			{flakes.map((flake) => (
				<span
					key={flake.id}
					className="snowflake"
					style={{
						left: `${flake.left}%`,
						width: `${flake.size}px`,
						height: `${flake.size}px`,
						opacity: flake.opacity,
						animationDuration: `${flake.duration}s`,
						animationDelay: `${flake.delay}s`,
						"--drift": `${flake.drift}px`,
					}}
				/>
			))}

			<style jsx>{`
				.snowfall-container {
					position: fixed;
					inset: 0;
					width: 100%;
					height: 100%;
					overflow: hidden;
					pointer-events: none;
					z-index: 9999;
				}
				
				.snowflake {
					position: absolute;
					top: -10px;
					display: block;
					background: white;
					border-radius: 50%;
					box-shadow: 0 0 6px rgba(255, 255, 255, 0.8);
					animation-name: snowfall;
					animation-timing-function: linear;
					animation-iteration-count: infinite;
					will-change: transform;
				}
				
				@keyframes snowfall {
					0% {
						transform: translate3d(0, -10px, 0);
					}
					25% {
						transform: translate3d(calc(var("--drift") * 0.3), 25vh, 0
						);
					}
					50% {
						transform: translate3d(var("--drift"), 50vh, 0);
					}
					75% {
						transform: translate3d(calc(var("--drift") * 0.5), 75vh, 0);
					}
					100% {
						transform: translate3d(0, 100vh, 0);
					}
				}
				
				@media (prefers-reduced-motion: reduce) {
					.snowflake {
						animation: none;
						display: none;
					}
				}
			`}
			</style>
		</div>
	);
}