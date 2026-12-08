"use client";

import FormProduct from "@/components/formProduct";
import ProductList from "@/components/productsList";
import { useState } from "react";
import style from "./home.module.scss";

interface IProduct {
	name: string;
	price: number;
	quantity: number;
	id: number;
}

export default function HomePage() {
	const [products, setProducts] = useState<IProduct[]>([]);

	let total = 0;
	for (const product of products) {
		total += product.price * product.quantity;
	}

	return (
		<>
			<header className={style.header}>
				<h1>Product Warehouse</h1>
				<h2>Total price: {total} </h2>
			</header>

			<main className={style.layout}>
				<FormProduct
					addProduct={(newProduct) =>
						setProducts([...products, newProduct])
					}
				/>
				<ProductList products={products} />
			</main>
		</>
	);
}
