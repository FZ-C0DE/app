import { Sidebar } from './Sidebar';

export const PemateriLayout = ({ children, userName }) => {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar role="pemateri" userName={userName} />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6">
          {children}
        </div>
      </main>
    </div>
  );
};
