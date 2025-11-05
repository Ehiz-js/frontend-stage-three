"use client";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import ShoppingBasket from "@/components/ShoppingBasket";
import { useBasketStore } from "@/store/cartStore";

function MainHeader({ isProductPage }: { isProductPage?: boolean }) {
	const [navigationVisible, setNavigationVisible] = useState(false);
	const [basketVisible, setBasketVisible] = useState(false);
	const navigationRef = useRef<HTMLUListElement>(null);
	const basketItemCount = useBasketStore((state: any) => state.basketItemCount);

	const toggleNavigation = () => {
		setNavigationVisible(!navigationVisible);
	};

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				navigationRef.current &&
				!navigationRef.current.contains(event.target as Node)
			) {
				setNavigationVisible(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, [navigationRef]);

	return (
		<nav className="mx-auto max-w-[1110px] text-white py-6 border-b border-white/20 relative">
			<div className="flex items-center justify-between">
				{/* Hamburger Icon (Tablet only) */}
				<div
					className="lg:hidden cursor-pointer mr-[30px]"
					onClick={toggleNavigation}
				>
					<Image
						src="/assets/hamburger.svg"
						alt="Menu"
						width={20}
						height={24}
					/>
				</div>

				{/* Logo (Always visible) */}
				<div className="flex-1 cursor-pointer lg:flex-none">
					<Image
						src="/assets/logo.svg"
						alt="Audiophile Logo"
						width={143}
						height={25}
					/>
				</div>

				{/* Desktop Navigation Links */}
				<ul className="hidden lg:flex flex-1 justify-center space-x-8 uppercase tracking-widest text-sm">
					<li>
						<a href="/" className="hover:text-(--orange-dark)">
							Home
						</a>
					</li>
					<li>
						<a href="/headphones" className="hover:text-(--orange-dark)">
							Headphones
						</a>
					</li>
					<li>
						<a href="/speakers" className="hover:text-(--orange-dark)">
							Speakers
						</a>
					</li>
					<li>
						<a href="/earphones" className="hover:text-(--orange-dark)">
							Earphones
						</a>
					</li>
				</ul>

				{/* Mobile Navigation Links */}
				{navigationVisible && (
					<ul
						ref={navigationRef}
						className={`lg:hidden flex flex-col absolute top-full left-0 w-full p-4 items-center gap-4 border-t border-white/20 ${isProductPage ? "bg-black" : "bg-transparent backdrop-blur-lg"}`}
					>
						<li className="uppercase tracking-widest text-sm w-full text-center">
							<a href="/" className="hover:text-(--orange-dark)">
								Home
							</a>
						</li>
						<li className="uppercase tracking-widest text-sm w-full text-center">
							<a href="/headphones" className="hover:text-(--orange-dark)">
								Headphones
							</a>
						</li>
						<li className="uppercase tracking-widest text-sm w-full text-center">
							<a href="#" className="hover:text-(--orange-dark)">
								Speakers
							</a>
						</li>
						<li className="uppercase tracking-widest text-sm w-full text-center">
							<a href="#" className="hover:text-(--orange-dark)">
								Earphones
							</a>
						</li>
					</ul>
				)}

				{/* Cart Icon (Always visible) */}
				<div className="flex-1 flex justify-end cursor-pointer lg:flex-none relative">
					<Image
						src="/assets/carts.svg"
						alt="Shopping Basket"
						width={24}
						height={24}
						onClick={() => setBasketVisible(true)}
					/>
					{basketItemCount > 0 && (
						<span className="absolute -top-2 -right-2 bg-(--orange-dark) text-white rounded-full h-5 w-5 flex items-center justify-center text-xs">
							{basketItemCount}
						</span>
					)}
				</div>
			</div>
			<ShoppingBasket
				isOpen={basketVisible}
				onClose={() => setBasketVisible(false)}
			/>
		</nav>
	);
}

export default MainHeader;
