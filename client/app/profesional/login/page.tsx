export default function ProfesionalLoginPage() {
  const loginUrl = "http://localhost:4000/api/auth/profesional";
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Acceso Profesionales
        </h1>
        <a
          href={loginUrl}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md flex items-center justify-center"
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 16h-1.8v-1.8h5V18H17zm0-3.6h-5v-1.8h5v1.8z"/>
          </svg>
          Iniciar sesión con Google
        </a>
      </div>
    </div>
  );
}