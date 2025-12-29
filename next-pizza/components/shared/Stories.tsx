'use client'

import React, { useEffect } from 'react'
import { cn } from '@/lib/utils'
import { X } from 'lucide-react'
import Container from './Container'
import { IStory } from '@/services/stories'
import { Api } from '@/services/api-client'
import ReactStories from 'react-insta-stories'
import { Skeleton } from '../ui'

interface Props {
  className?: string;
}

const Stories: React.FC<Props> = ({ className }) => {
  const [stories, setStories] = React.useState<IStory[]>([])
  const [open, setOpen] = React.useState(false)
  const [selectedStory, setSelectedStory] = React.useState<IStory>()

  useEffect(() => {
    async function fetchStories () {
      const data = await Api.stories.getAll()
      setStories(data)
    }

    fetchStories()
  }, [])

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const onClickStory = (story: IStory) => {
    setSelectedStory(story)

    if (story.items.length > 0) setOpen(true)
  }

  return (
    <div className='mx-10'>
      <Container className={cn('flex items-center justify-between gap-2 my-10 overflow-auto scrollbar pb-5', className)}>
        {stories.length === 0 &&
          [...Array(6)].map((_, index) => (
            <Skeleton key={index} className="w-[200px] h-[250px]" />
          ))
        }

        {stories.map((story) => (
          <img
            key={story.id}
            onClick={() => onClickStory(story)}
            className="rounded-md cursor-pointer"
            height={250}
            width={200}
            src={story.previewImageUrl}
            alt='story'
          />
        ))}

        {open && (
          <div
            className="absolute left-0 top-0 w-full h-full bg-black/80 flex items-center justify-center z-30"
            onClick={() => setOpen(false)}
          >
            <div className="relative" style={{ width: 520 }}>
              <button className="absolute -right-10 -top-5 z-30" onClick={() => setOpen(false)}>
                <X className="absolute top-0 right-0 w-8 h-8 text-white/50" />
              </button>

              <ReactStories
                onAllStoriesEnd={() => setOpen(false)}
                stories={selectedStory?.items.map((item) => ({ url: item.sourceUrl })) || []}
                defaultInterval={3000}
                width={520}
                height={800}
              />
            </div>
          </div>
        )}
      </Container>
    </div>
  )
}

export default Stories