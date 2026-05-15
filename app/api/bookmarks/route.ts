import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { JSDOM } from 'jsdom'
import { auth } from '@clerk/nextjs/server'

function normalizeUrl(rawUrl: string) {
  const trimmed = rawUrl?.trim()

  if (!trimmed) {
    throw new Error('Missing URL')
  }

  return trimmed.startsWith('http://') ||
    trimmed.startsWith('https://')
    ? trimmed
    : `https://${trimmed}`
}

function getMetadataTitle(
  url: string,
  html: string
) {
  const dom = new JSDOM(html)

  const doc = dom.window.document

  return (
    doc
      .querySelector(
        'meta[property="og:title"]'
      )
      ?.getAttribute('content')
      ?.trim() ||
    doc
      .querySelector(
        'meta[name="twitter:title"]'
      )
      ?.getAttribute('content')
      ?.trim() ||
    doc.title?.trim() ||
    new URL(url).hostname ||
    'Untitled'
  )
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

    const url = normalizeUrl(
      body.url
    )

    const collectionId =
      body.collectionId || null

    let title = new URL(url).hostname

    let favicon = `https://www.google.com/s2/favicons?domain=${
      new URL(url).hostname
    }&sz=64`

    try {
      const response = await fetch(
        url,
        {
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
          },
        }
      )

      if (response.ok) {
        const html =
          await response.text()

        title =
          getMetadataTitle(
            url,
            html
          )
      } else {
        console.warn(
          `Bookmark fetch failed with status ${response.status} for ${url}.`
        )
      }
    } catch (scrapeError) {
      console.warn(
        `Unable to scrape metadata for ${url}.`,
        scrapeError
      )
    }

    const bookmark =
      await prisma.bookmark.create({
        data: {
          userId,

          url,
          title,
          favicon,
          collectionId,
        },
      })

    return NextResponse.json(
      bookmark
    )
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      {
        error:
          'Failed to save bookmark',
        message: String(error),
      },
      {
        status: 500,
      }
    )
  }
}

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
    const bookmarks =
      await prisma.bookmark.findMany({
        where: {
          userId,
        },

        orderBy: {
          createdAt: 'desc',
        },
      })

    return NextResponse.json(
      bookmarks
    )
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      {
        error:
          'Failed to fetch bookmarks',
      },
      {
        status: 500,
      }
    )
  }
}

export async function PATCH(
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

    const { id, favorite } = body

    if (
      !id ||
      typeof favorite !== 'boolean'
    ) {
      return NextResponse.json(
        {
          error:
            'Bookmark ID and favorite status are required',
        },
        {
          status: 400,
        }
      )
    }

    const bookmark =
      await prisma.bookmark.update({
        where: {
          id,
          userId,
        },

        data: {
          favorite,
        },
      })

    return NextResponse.json(
      bookmark
    )
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      {
        error:
          'Failed to update bookmark',
      },
      {
        status: 500,
      }
    )
  }
}

export async function DELETE(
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

  const { searchParams } =
    new URL(req.url)

  const id =
    searchParams.get('id')

  if (!id) {
    return NextResponse.json(
      {
        error: 'Missing ID',
      },
      {
        status: 400,
      }
    )
  }

  try {
    await prisma.bookmark.delete({
      where: {
        id,
        userId,
      },
    })

    return NextResponse.json({
      success: true,
    })
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      {
        error:
          'Failed to delete bookmark',
      },
      {
        status: 500,
      }
    )
  }
}