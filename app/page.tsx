import Link from "next/link";

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold">SplitPay 💸</h1>

      <div className="mt-6 flex gap-4">
        <Link href="/create">
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Create Bill
          </button>
        </Link>

        <button className="bg-gray-200 px-4 py-2 rounded">
          Join Bill
        </button>
      </div>
    </main>
  );
}