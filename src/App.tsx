import React, { useState } from "react";
import InputField from "./components/InputField/InputField";
import DataTable from "./components/DataTable/DataTable";

export default function App() {
  const [name, setName] = useState("");
  const [selected, setSelected] = useState<any[]>([]);

  const data = [
    { id: 1, name: "Alice", age: 24 },
    { id: 2, name: "Bob", age: 30 },
    { id: 3, name: "Celine", age: 28 },
  ];

  const columns = [
    { key: "name", title: "Name", dataIndex: "name" as const, sortable: true },
    { key: "age", title: "Age", dataIndex: "age" as const, sortable: true },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-tr from-indigo-100 via-white to-pink-100 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950 py-0 px-0 flex flex-col">
      {/* Header */}
      <header className="w-full bg-white/80 dark:bg-gray-950/80 backdrop-blur-md shadow-lg py-6 px-0 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-6">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-600 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent tracking-tight drop-shadow-lg">
            My UI Kit
          </h1>
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 tracking-widest uppercase">World Class UI/UX</span>
        </div>
      </header>

      <main className="flex-1 w-full flex flex-col items-center justify-center">
        <div className="w-full max-w-5xl mx-auto space-y-14 py-12 px-4 sm:px-8">
          {/* Input Section */}
          <section className="rounded-3xl shadow-2xl bg-white/90 dark:bg-gray-900/90 border border-gray-100 dark:border-gray-800 p-8 transition-all hover:shadow-[0_8px_32px_0_rgba(99,102,241,0.15)]">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <span className="inline-block w-2 h-6 bg-gradient-to-b from-indigo-400 to-pink-400 rounded-full mr-2" />
              InputField Examples
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6 text-base">Modern, accessible, and beautiful input fields for your next project.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <InputField
                  label="Name"
                  placeholder="Type a name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  helperText="Try typing and using the clear button"
                  clearable
                  variant="filled"
                  size="lg"
                />
              </div>
              <div className="space-y-4">
                <InputField
                  label="Password"
                  type="password"
                  placeholder="Enter your password"
                  showPasswordToggle
                  clearable
                  helperText="You can toggle visibility 👁️"
                  variant="outlined"
                  size="lg"
                />
              </div>
            </div>
          </section>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <span className="flex-1 h-px bg-gradient-to-r from-indigo-200 via-pink-200 to-fuchsia-200 dark:from-gray-800 dark:via-gray-700 dark:to-indigo-900" />
            <span className="text-xs font-bold text-gray-400 dark:text-gray-600 tracking-widest uppercase">Showcase</span>
            <span className="flex-1 h-px bg-gradient-to-l from-indigo-200 via-pink-200 to-fuchsia-200 dark:from-gray-800 dark:via-gray-700 dark:to-indigo-900" />
          </div>

          {/* DataTable Section */}
          <section className="rounded-3xl shadow-2xl bg-white/90 dark:bg-gray-900/90 border border-gray-100 dark:border-gray-800 p-8 transition-all hover:shadow-[0_8px_32px_0_rgba(99,102,241,0.15)]">
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white flex items-center gap-2">
              <span className="inline-block w-2 h-6 bg-gradient-to-b from-pink-400 to-indigo-400 rounded-full mr-2" />
              DataTable Example
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6 text-base">Elegant, interactive tables for your data needs.</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-100 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 shadow-lg">
              <DataTable
                data={data}
                columns={columns}
                selectable
                selectableMode="multiple"
                onRowSelect={(rows) => setSelected(rows)}
              />
            </div>
            <p className="mt-6 text-sm text-gray-600 dark:text-gray-400 text-right">
              Selected rows: {" "}
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                {selected.length}
              </span>
            </p>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 bg-gradient-to-r from-indigo-100 via-pink-100 to-fuchsia-100 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950 border-t border-gray-200 dark:border-gray-800 mt-8">
        <div className="max-w-5xl mx-auto px-6 text-center text-xs text-gray-500 dark:text-gray-600">
          &copy; {new Date().getFullYear()} My UI Kit. Designed By Manish for Uzence Design Studio

        </div>
      </footer>
    </div>
  );
}
