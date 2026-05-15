import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    if (!id) {
      return NextResponse.json(
        {
          error: 'Collection ID is required',
        },
        {
          status: 400,
        }
      )
    }

    // Set all bookmarks in this collection to no collection
    await prisma.bookmark.updateMany({
      where: {
        collectionId: id,
      },
      data: {
        collectionId: null,
      },
    })

    // Delete the collection
    await prisma.collection.delete({
      where: {
        id,
      },
    })

    return NextResponse.json({
      success: true,
    })
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      {
        error: 'Failed to delete collection',
      },
      {
        status: 500,
      }
    )
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await req.json()
    const { name, color } = body

    if (!id) {
      return NextResponse.json(
        {
          error: 'Collection ID is required',
        },
        {
          status: 400,
        }
      )
    }

    const collection = await prisma.collection.update({
      where: { id },
      data: {
        ...(name && { name: name.trim() }),
        ...(color && { color }),
      },
    })

    return NextResponse.json(collection)
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      {
        error: 'Failed to update collection',
      },
      {
        status: 500,
      }
    )
  }
}
