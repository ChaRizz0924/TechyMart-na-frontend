"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import Navbar from "@/components/navbar";

export default function Dashboard() {
  const [sales, setSales] = useState([]);
  const [categorySales, setCategorySales] = useState([]);

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/sales`).then(res => setSales(res.data));
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/analytics/category-sales`).then(res => setCategorySales(res.data));
  }, []);

  return (
    <>
    <Navbar />
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-4 text-center">Dashboard</h1>
            <p className="text-center">Here you can view sales data, inventory, and analytics.</p>
        </div>
    <div className="p-6 grid gap-6">
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold">Sales Records</h2>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Customer's Age</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sales.map((s: any) => (
                <TableRow key={s.sale_id}>
                  <TableCell>{s.product_name}</TableCell>
                  <TableCell>{s.category}</TableCell>
                  <TableCell>{s.price}</TableCell>
                  <TableCell>{s.quantity}</TableCell>
                  <TableCell>{s.customer_age}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold">Category Sales (Descriptive Analytics)</h2>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categorySales}>
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="total_sales" fill="maroon" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
    </> 
  );
}
