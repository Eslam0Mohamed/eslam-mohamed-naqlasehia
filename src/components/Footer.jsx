export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 py-6 mt-10 transition-colors duration-200">
      <div className="container mx-auto px-4 text-center">
        <p className="mb-2 text-sm md:text-base">© {new Date().getFullYear()} Naqla Sehia. All rights reserved.</p>
        <div className="flex justify-center gap-6 text-xs md:text-sm">
          <a href="#" className="hover:text-blue-600 dark:hover:text-gray-100">Privacy Policy</a>
          <a href="#" className="hover:text-blue-600 dark:hover:text-gray-100">Terms</a>
          <a href="#" className="hover:text-blue-600 dark:hover:text-gray-100">Contact</a>
        </div>
      </div>
    </footer>
  );
}
