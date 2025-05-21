import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-8 py-16 px-6 md:px-20 flex-1">
        <div className="flex-1 flex flex-col gap-6">
          <h1 className="text-5xl md:text-6xl font-extrabold text-powerblue-dark mb-4">
            Bem-vindo à <span className="text-accent">Powervet</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-6">
            Cuidando do seu pet com amor, tecnologia e uma equipe dedicada.<br />
            Consultas, cirurgias, exames, banho & tosa e muito mais em um só lugar!
          </p>
          <div className="flex gap-4 mt-4">
            <a
              href="#Services"
              className="bg-accent text-white px-8 py-3 rounded-full font-semibold shadow hover:bg-powerblue-dark transition"
            >
              Nossos Serviços
            </a>
            <a
              href="#Contact"
              className="border-2 border-accent text-accent px-8 py-3 rounded-full font-semibold hover:bg-accent hover:text-white transition"
            >
              Fale Conosco
            </a>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <Image
            src="/Logo_of_Garena_Free_Fire.png"
            alt="Mascote Powervet"
            width={320}
            height={320}
            className="rounded-xl shadow-lg object-contain bg-white"
            priority
          />
        </div>
      </section>

      {/* Destaques */}
      <section className="py-12 px-6 md:px-20 bg-white flex flex-col gap-8">
        <h2 className="text-3xl font-bold text-powerblue-dark text-center mb-8">Por que escolher a Powervet?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center gap-2">
            <Image src="/file.svg" alt="Equipe" width={56} height={56} />
            <h3 className="font-semibold text-powerblue">Equipe Especializada</h3>
            <p className="text-gray-600 text-base">Veterinários experientes e apaixonados pelo bem-estar animal.</p>
          </div>
          <div className="flex flex-col items-center text-center gap-2">
            <Image src="/window.svg" alt="Estrutura" width={56} height={56} />
            <h3 className="font-semibold text-powerblue">Estrutura Moderna</h3>
            <p className="text-gray-600 text-base">Ambiente seguro, confortável e equipado com tecnologia de ponta.</p>
          </div>
          <div className="flex flex-col items-center text-center gap-2">
            <Image src="/globe.svg" alt="Atendimento" width={56} height={56} />
            <h3 className="font-semibold text-powerblue">Atendimento Completo</h3>
            <p className="text-gray-600 text-base">Consultas, exames, cirurgias, banho & tosa, petshop e mais!</p>
          </div>
        </div>
      </section>
    </div>
  );
}