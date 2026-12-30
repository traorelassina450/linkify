import { prisma } from "./prisma";

async function main() {
  const user = await prisma.user.create({
    data: {
      email: "moussa@example.com",
      username: "moussa",
      name: "Moussa",
      posts: {
        create: {
          title: "Premier article",
          content: "Prisma 7 + SQLite fonctionnent.",
        },
      },
    },
    include: { posts: true },
  });

  console.log(JSON.stringify(user, null, 2));
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
