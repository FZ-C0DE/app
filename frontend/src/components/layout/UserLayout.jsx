import { Sidebar } from './Sidebar';

export const UserLayout = ({ children, userName }) => {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar role="user" userName={userName} />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6">
          {children}
        </div>
      </main>
    </div>
  );
};
