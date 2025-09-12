import { Copyright } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-gray-300 p-4 flex flex-col justify-center items-center">
      <p className="text-xs flex items-center gap-1">
        <Copyright size={12} />
        Copy Right {new Date().getFullYear()}
      </p>
      <p className="text-xs">All Rigt Reserved</p>
    </footer>
  );
};
