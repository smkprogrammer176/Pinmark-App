import { NextResponse } from 'next/server'

import { prisma } from '@/lib/prisma'

import { auth } from '@clerk/nextjs/server'

export async function GET() {
  const { userId } = await auth()

  if (!userId) {
    return NextResponse.json(
      {
        error: 'Unauthorized',
      },
      {
        status: 401,
      }
    )
  }

  try {
    const collections =
      await prisma.collection.findMany({
        where: {
          userId,
        },

        include: {
          _count: {
            select: {
              bookmarks: true,
            },
          },
        },

        orderBy: {
          createdAt: 'desc',
        },
      })

    return NextResponse.json(
      collections
    )
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      {
        error:
          'Failed to fetch collections',
      },
      {
        status: 500,
      }
    )
  }
}

export async function POST(
  req: Request
) {
  const { userId } = await auth()

  if (!userId) {
    return NextResponse.json(
      {
        error: 'Unauthorized',
      },
      {
        status: 401,
      }
    )
  }

  try {
    const body = await req.json()

    const collection =
      await prisma.collection.create({
        data: {
          userId,

          name: body.name,
          color: body.color,
        },
      })

    return NextResponse.json(
      collection
    )
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      {
        error:
          'Failed to create collection',
      },
      {
        status: 500,
      }
    )
  }
}