import { motion, useReducedMotion } from "motion/react"
import { ImageWithFallback } from "./figma/ImageWithFallback"
import { ArrowLeft, ArrowRight, Calendar, Users, Clock } from "lucide-react"
import { useState } from "react"

interface Event {
  id: number
  name: string
  month: string
  description: string
  significance: string
  participants: string
  duration: string
  category: "Ceremony" | "Festival" | "Seasonal" | "Spiritual"
}

const categoryColors: Record<Event["category"], string> = {
  Ceremony: "bg-red-100 text-red-800",
  Festival: "bg-orange-100 text-orange-900",
  Seasonal: "bg-green-100 text-green-900",
  Spiritual: "bg-purple-100 text-purple-900",
}

const calendarPhotos = {
  jumping: {
    src: new URL("../../imports/twomenjumping.jpg", import.meta.url).href,
    alt: "Two figures jumping at sunrise beside an acacia tree",
  },
  village: {
    src: new URL("../../imports/villagesunset.jpg", import.meta.url).href,
    alt: "A Maasai village and its surrounding landscape",
  },
  community: {
    src: new URL("../../imports/circlehands.jpg", import.meta.url).href,
    alt: "People in traditional dress joining hands in a circle",
  },
  cattle: {
    src: new URL("../../imports/cattle.webp", import.meta.url).href,
    alt: "Cattle in a pastoral setting",
  },
  landscape: {
    src: new URL("../../imports/oldman.jpg", import.meta.url).href,
    alt: "A man looking over the grasslands at sunset",
  },
}

const eventPhotos: Record<number, keyof typeof calendarPhotos> = {
  1: "jumping",
  2: "community",
  3: "village",
  4: "village",
  5: "cattle",
  6: "cattle",
  7: "landscape",
  8: "jumping",
  9: "community",
  10: "landscape",
  11: "village",
  12: "community",
}

export function CulturalCalendar() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [pageIndex, setPageIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const reduceMotion = useReducedMotion()

  const events: Event[] = [
    {
      id: 1,
      name: "Eunoto Ceremony",
      month: "Variable (Every 7-15 years)",
      description:
        "Warrior graduation ceremony marking transition from warrior to elder",
      significance:
        "One of the most important Maasai ceremonies, symbolizing maturity and responsibility",
      participants: "Warriors (Moran) and entire community",
      duration: "7-10 days",
      category: "Ceremony",
    },
    {
      id: 2,
      name: "Enkipaata",
      month: "August - September",
      description:
        "Pre-circumcision ceremony for young boys entering warriorhood",
      significance:
        "First step in the long journey to becoming a Maasai warrior",
      participants: "Boys aged 12-14 and their families",
      duration: "3-4 days",
      category: "Ceremony",
    },
    {
      id: 3,
      name: "Emuratta",
      month: "December - January",
      description: "Circumcision ceremony for boys becoming warriors",
      significance: "Critical rite of passage marking entry into manhood",
      participants: "Initiates and community members",
      duration: "1-2 months (including recovery)",
      category: "Ceremony",
    },

    {
      id: 5,
      name: "Long Rains Season",
      month: "March - May",
      description: "Main rainy season when grass is plentiful",
      significance: "Time of abundance, ceremonies, and celebrations",
      participants: "Entire community",
      duration: "2-3 months",
      category: "Seasonal",
    },
    {
      id: 6,
      name: "Short Rains Season",
      month: "October - December",
      description: "Secondary rainy season important for grazing",
      significance: "Preparation for ceremonies and gatherings",
      participants: "Entire community",
      duration: "2-3 months",
      category: "Seasonal",
    },
    {
      id: 7,
      name: "Dry Season Gathering",
      month: "January - February",
      description: "Communities gather at water sources during drought",
      significance: "Sharing of resources and strengthening social bonds",
      participants: "Multiple communities",
      duration: "Ongoing during dry season",
      category: "Seasonal",
    },
    {
      id: 8,
      name: "Olngesherr",
      month: "Variable",
      description: "Meat-eating ceremony for warriors",
      significance: "Strengthens warrior bonds and hunting skills",
      participants: "Warriors (Moran)",
      duration: "1-2 weeks",
      category: "Festival",
    },
    {
      id: 9,
      name: "Marriage Ceremonies",
      month: "Year-round (peak in dry seasons)",
      description: "Traditional wedding celebrations with cattle exchanges",
      significance: "Unites families and communities",
      participants: "Families and community",
      duration: "3-7 days",
      category: "Ceremony",
    },
    {
      id: 10,
      name: "Rain Prayer Gatherings",
      month: "Before rainy seasons",
      description: "Spiritual ceremonies calling for rain",
      significance: "Connects community with Enkai (God)",
      participants: "Elders and spiritual leaders",
      duration: "1-2 days",
      category: "Spiritual",
    },
    {
      id: 11,
      name: "Harvest Celebrations",
      month: "July - September",
      description: "Celebrating honey harvest and seasonal bounty",
      significance: "Giving thanks for nature's provision",
      participants: "Entire community",
      duration: "Varies",
      category: "Festival",
    },
    {
      id: 12,
      name: "New Year Blessing",
      month: "January",
      description: "Elders bless the community for the coming year",
      significance: "Spiritual protection and prosperity prayers",
      participants: "Entire community",
      duration: "1 day",
      category: "Spiritual",
    },
  ]

  const filteredEvents =
    selectedCategory === "All"
      ? events
      : events.filter((e) => e.category === selectedCategory)
  const event = filteredEvents[pageIndex]
  const photo = calendarPhotos[eventPhotos[event.id] ?? "village"]
  const eventDetails = [
    { label: "Timing", Icon: Calendar, value: event.month },
    { label: "Duration", Icon: Clock, value: event.duration },
    { label: "Participants", Icon: Users, value: event.participants },
  ]

  return (
    <section
      id="calendar"
      aria-labelledby="calendar-heading"
      className="py-20 px-4 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50"
    >
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-8">
          <Calendar
            aria-hidden="true"
            className="mx-auto mb-4 size-12 text-red-800"
          />
          <h2
            id="calendar-heading"
            className="text-4xl md:text-5xl mb-4 text-gray-900"
          >
            Cultural Calendar
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Explore Maasai ceremonies, gatherings, and seasons one page at a
            time.
          </p>
        </header>

        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-7">
            <p className="font-medium text-stone-900">Year-round traditions</p>
            <label className="flex flex-wrap items-center gap-2 text-sm text-stone-700">
              Category
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value)
                  setPageIndex(0)
                  setDirection(1)
                }}
                className="min-h-11 rounded-lg border border-stone-300 bg-white px-3 text-sm text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800"
              >
                <option value="All">All events</option>
                {Object.keys(categoryColors).map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="overflow-hidden border-y border-stone-200 bg-[#fffbf0] [perspective:1200px]">
            <motion.article
              key={event.id}
              id="calendar-event-page"
              aria-labelledby="calendar-event-title"
              initial={
                reduceMotion
                  ? false
                  : { rotateY: -direction * 20, opacity: 0.65 }
              }
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.26,
                ease: "easeOut",
              }}
              style={{
                transformOrigin: direction > 0 ? "left center" : "right center",
              }}
              className="grid items-center gap-6 border-l-4 border-red-800 bg-[#fffbf0] p-5 sm:gap-8 sm:p-8 md:grid-cols-2"
            >
              <figure className="min-w-0">
                <ImageWithFallback
                  src={photo.src}
                  alt={photo.alt}
                  className="aspect-[4/3] w-full rounded-xl border border-stone-200 object-cover"
                />
                <figcaption className="mt-2 text-sm text-stone-600">
                  Illustrative photo
                </figcaption>
              </figure>
              <div className="min-w-0">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${categoryColors[event.category]}`}
                >
                  {event.category}
                </span>
                <h3
                  id="calendar-event-title"
                  className="mb-3 mt-3 font-serif text-3xl text-red-900 sm:text-4xl"
                >
                  {event.name}
                </h3>
                <p className="text-stone-800">{event.description}</p>
                <dl className="my-4 space-y-2 border-y border-amber-900/20 py-4 text-sm text-stone-800">
                  {eventDetails.map(({ label, Icon, value }) => (
                    <div
                      key={label}
                      className="flex flex-wrap items-baseline gap-x-2 gap-y-1"
                    >
                      <dt className="inline-flex items-center gap-2 font-semibold">
                        <Icon
                          aria-hidden="true"
                          className="size-4 text-red-800"
                        />
                        {label}:
                      </dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="rounded-lg bg-red-50 px-4 py-3">
                  <h4 className="mb-1 text-sm font-semibold text-red-900">
                    Significance
                  </h4>
                  <p className="text-sm text-stone-800">{event.significance}</p>
                </div>
              </div>
            </motion.article>
          </div>
          <nav
            aria-label="Cultural calendar pages"
            className="grid grid-cols-[auto_1fr_auto] items-center gap-2 px-3 py-4 sm:px-7"
          >
            {[
              {
                label: "Previous",
                step: -1,
                Icon: ArrowLeft,
                position: "col-start-1",
              },
              {
                label: "Next",
                step: 1,
                Icon: ArrowRight,
                position: "col-start-3",
              },
            ].map(({ label, step, Icon, position }) => {
              const target = pageIndex + step
              const unavailable = target < 0 || target >= filteredEvents.length
              return (
                <button
                  key={label}
                  type="button"
                  aria-label={`${label} event page`}
                  aria-controls="calendar-event-page"
                  aria-disabled={unavailable}
                  onClick={() => {
                    if (unavailable) return
                    setDirection(step)
                    setPageIndex(target)
                  }}
                  className={`${position} row-start-1 inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-red-800 bg-red-800 px-2.5 text-sm font-medium text-white hover:bg-red-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800 aria-disabled:cursor-default aria-disabled:border-stone-200 aria-disabled:bg-stone-100 aria-disabled:text-stone-600 sm:px-4`}
                >
                  {step < 0 && <Icon aria-hidden="true" className="size-4" />}
                  {label}
                  {step > 0 && <Icon aria-hidden="true" className="size-4" />}
                </button>
              )
            })}
            <p
              aria-live="polite"
              aria-atomic="true"
              className="col-start-2 row-start-1 text-center text-sm font-medium text-stone-700"
            >
              Page {pageIndex + 1} of {filteredEvents.length}
              <span className="sr-only">: {event.name}</span>
            </p>
          </nav>
        </div>

        {/* Info Section */}
        <div className="mt-12 bg-gradient-to-r from-red-800 to-orange-800 text-white rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-3xl mb-4">Living Calendar</h3>
              <p className="text-white/90 mb-4">
                The Maasai calendar is not fixed by dates but follows natural
                cycles—the rains, the grass, the stars. Ceremonies happen when
                elders determine the time is right.
              </p>
              <p className="text-white/90">
                This connection to nature ensures that traditions remain in
                harmony with the environment and the needs of the community.
              </p>
            </div>
            <div>
              <h3 className="text-3xl mb-4">Community Centered</h3>
              <p className="text-white/90 mb-4">
                Every ceremony involves the entire community, strengthening
                social bonds and passing knowledge to younger generations.
              </p>
              <p className="text-white/90">
                Visitors are often welcomed to observe certain ceremonies,
                offering a unique window into Maasai culture and spirituality.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
