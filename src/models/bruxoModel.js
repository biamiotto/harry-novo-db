import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// Criar exportando a variável -> findAll que vai ser o SELECT * FROM bruxos
export const encontreTodos = async () => {
    return await prisma.bruxo.findMany({
        orderBy: { nome: 'asc'}
    });
}

export const encontreUm = async () => {
    return await prisma.bruxo.findUnique({
        where: { id: Number(id) }
    })
}