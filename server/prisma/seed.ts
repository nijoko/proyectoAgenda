import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  //crear ubicasao
    const ubicacionLampa = await prisma.ubicacion.upsert({
    where: { id: 1 },
    update: {},
    create: {
      sede: "Lampa",
      direccion: "Avenida Principal 123",
      codigo_postal: "9380000"
    }
  });
    const ubicacionQuintero = await prisma.ubicacion.upsert({
    where: { id: 2 },
    update: {},
    create: {
      sede: "Quintero",
      direccion: "Avenida Quintero 456",
      codigo_postal: "2490000"
    }
  });

  // Crear especialidades con precios base
  const specialties = [
    { name: "Kinesiología Adulto", session_duration: 40, base_price: 19000 },
    { name: "Kinesiología Infantil", session_duration: 40, base_price: 19000 },
    { name: "Kinesiología Respiratoria", session_duration: 40, base_price: 25000 },
    { name: "Terapia Ocupacional", session_duration: 60, base_price: 19000 },
    { name: "Psicología", session_duration: 60, base_price: 19000 },
    { name: "Fonoaudiología", session_duration: 45, base_price: 19000 },
    { name: "Educación Diferencial", session_duration: 45, base_price: 19000 },
    { name: "Psicopedagogía", session_duration: 45, base_price: 19000 },
    { name: "Terapias Complementarias", session_duration: 60, base_price: 19000 },
    { name: "Masaje", session_duration: 60, base_price: 23000 },
    { name: "Neurología Infanto Juvenil", session_duration: 60, base_price: 48000 },
    { name: "Podología", session_duration: 30, base_price: 19000 },
    { name: "Nutrición", session_duration: 60, base_price: 19000 }
  ];


  
  // Inserta todas las especialidades de una vez, omitiendo duplicados
  await prisma.specialty.createMany({
    data: specialties,
    skipDuplicates: true,
  });


  // Crear tablas de precios y promociones
  // Kinesiología Adulto
  const kinesiologiaAdulto = await prisma.specialty.findUnique({
    where: { name: "Kinesiología Adulto" }
  });

  if (kinesiologiaAdulto) {
    await prisma.priceTable.createMany({
      data: [
        { specialty_id: kinesiologiaAdulto.id, sessions: 5, price: 87500, is_promotion: true },
        { specialty_id: kinesiologiaAdulto.id, sessions: 10, price: 150000, is_promotion: true }
      ]
    });
  }

  // Kinesiología Infantil
  const kinesiologiaInfantil = await prisma.specialty.findUnique({
    where: { name: "Kinesiología Infantil" }
  });

  if (kinesiologiaInfantil) {
    await prisma.priceTable.createMany({
      data: [
        { specialty_id: kinesiologiaInfantil.id, sessions: 5, price: 87500, is_promotion: true },
        { specialty_id: kinesiologiaInfantil.id, sessions: 10, price: 150000, is_promotion: true }
      ]
    });
  }

  // Grupo de especialidades con misma estructura de precios
  const commonSpecialties = [
    "Terapia Ocupacional",
    "Psicología",
    "Fonoaudiología",
    "Educación Diferencial",
    "Psicopedagogía"
  ];

  for (const name of commonSpecialties) {
    const specialty = await prisma.specialty.findUnique({ where: { name } });
    if (specialty) {
      await prisma.priceTable.createMany({
        data: [
          { specialty_id: specialty.id, sessions: 4, price: 70000, is_promotion: true }
        ]
      });
    }
  }

  // Especialidades sin promoción
  const noPromoSpecialties = [
    "Kinesiología Respiratoria",
    "Terapias Complementarias",
    "Masaje",
    "Neurología Infanto Juvenil",
    "Podología",
    "Nutrición"
  ];

  for (const name of noPromoSpecialties) {
    const specialty = await prisma.specialty.findUnique({ where: { name } });
    if (specialty) {
      await prisma.priceTable.create({
        data: {
          specialty_id: specialty.id,
          sessions: 1,
          price: specialty.base_price || 0
        }
      });
    }
  }

// ...existing code...

// Crear usuario admin
await prisma.user.upsert({
  where: { email: "fundacionlampa@gmail.com" },
  update: {},
  create: {
    name: "Cuenta de desarrollo",
    email: "fundacionlampa@gmail.com",
    role: "ADMIN",
    password_hash: "hasheado_con_bcrypt",
    rut: "111111111-1"
  }
});

// Crear usuario profesional (kinesiólogo adulto)
await prisma.user.upsert({
  where: { email: "doctortruman640@gmail.com" },
  update: {},
  create: {
    name: "Dr. Truman",
    email: "doctortruman640@gmail.com",
    role: "PROFESSIONAL",
    password_hash: "hasheado_con_bcrypt",
    rut: "222222222-2",
    professional: {
      create: {
        specialty: {
          connect: { name: "Kinesiología Adulto" }
        },
        location: {
          connect: { id: 1 } // Asumiendo que ya existe una ubicación con ID 1
        }
      }
    }
  }
});

console.log("Seed completado con éxito!");
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });