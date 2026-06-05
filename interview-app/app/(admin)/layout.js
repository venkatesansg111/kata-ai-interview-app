import Sidebar from '@/components/Sidebar';

export default function AdminLayout({ children }) {
  return (
    <>
      <Sidebar />
      <main className="main-content">
        {children}
      </main>
    </>
  );
}
