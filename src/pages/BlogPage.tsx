import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const stories = [
  {
    category: 'Wedding Planning',
    date: 'A thoughtful guide',
    title: 'A wedding weekend that feels like your story',
    paragraphs: [
      'The best wedding weekends have a rhythm: a warm welcome, room for everyone to connect, and a ceremony that never feels rushed. Begin with the moments that matter most to you, then build the schedule around them.',
      'Share a simple itinerary with guests, leave breathing room between events, and choose a few personal details that make the celebration unmistakably yours. Thoughtful pacing lets you be present for every part of it.',
    ],
  },
  {
    category: 'Rituals & Traditions',
    date: 'A celebration guide',
    title: 'Bringing Haldi, Mehendi and Sangeet together',
    paragraphs: [
      'Each pre-wedding celebration has its own energy. Let the Haldi feel bright and relaxed, give Mehendi a comfortable pace, and let the Sangeet build into a joyful evening of music and dancing.',
      'A shared colour story or a small family tradition can connect the events without making them feel alike. Plan around your guests’ comfort and the moments you most want to remember.',
    ],
  },
  {
    category: 'Wedding Keepsakes',
    date: 'For the moments after',
    title: 'How to make your wedding photographs feel timeless',
    paragraphs: [
      'A timeless wedding gallery holds more than portraits. It gathers the small gestures, the generations together, the quiet anticipation, and the spontaneous laughter that made the day yours.',
      'Make a short list of people and moments you care about, then trust your photographer to notice what unfolds naturally. A mix of candid frames and considered portraits will tell the fuller story.',
    ],
  },
  {
    category: 'Wedding Planning',
    date: 'A practical timeline',
    title: 'A wedding planning timeline for celebrations in Bihar',
    paragraphs: [
      'Start with the guest list, event format and a budget range, then shortlist venues and key vendors before setting the detailed schedule. Confirm the ceremony needs, travel arrangements and family responsibilities early so planning decisions have a clear order.',
      'As the date approaches, share one run sheet with family and suppliers, include setup and travel buffers, and assign a point person for each event. A realistic timeline leaves room for rituals and keeps the couple present.',
    ],
  },
  {
    category: 'Local Wedding Guide',
    date: 'A city checklist',
    title: 'Planning a wedding in Jamui, Patna, Gaya or Deoghar',
    paragraphs: [
      'For a wedding in Jamui, Patna, Gaya or Deoghar, begin by checking guest travel, accommodation, venue access and the time needed to move between events. Ask venues about setup windows, power, rain cover and the best spots for portraits.',
      'Share these details with your planning and photography teams before the event. Clear local logistics help vendors build a practical schedule and make the celebration welcoming for relatives arriving from other parts of Bihar and Jharkhand.',
    ],
  },
  {
    category: 'Wedding Photography',
    date: 'A photographer checklist',
    title: 'Choosing a wedding photographer in Bihar or Jharkhand',
    paragraphs: [
      'Look beyond a few highlight images: review complete wedding stories, ask how the team photographs rituals and family moments, and check that their style feels natural to you. Discuss who will be present and how the team coordinates with the ceremony schedule.',
      'Before booking, confirm coverage hours, deliverables, backup plans, payment milestones and image-use permissions in writing. A clear agreement helps couples compare options and know what to expect after the wedding.',
    ],
  },
  {
    category: 'Wedding Photography',
    date: 'A family photo guide',
    title: 'Build a family-first wedding photo list',
    paragraphs: [
      'Write down the family groupings that matter most, including elders, siblings, relatives travelling from afar and any sensitive family arrangements. Keep the list short enough to complete without pulling the couple away from the celebration for too long.',
      'Choose a relative who knows both families to gather people when it is time for portraits. The photographer can then focus on expressions and connection instead of searching for guests between ceremonies.',
    ],
  },
  {
    category: 'Rituals & Photography',
    date: 'A celebration guide',
    title: 'Photographing Haldi and Mehendi with care',
    paragraphs: [
      'Haldi and Mehendi celebrations are full of movement, colour and close family moments. Plan for comfortable light, clear walkways and a place where guests can gather without crowding the couple or interrupting the ritual.',
      'Let the photographer know which traditions and people are especially important to you. A mix of wide celebration frames, candid reactions and a few relaxed portraits preserves the mood without turning the event into a long series of posed shots.',
    ],
  },
  {
    category: 'Wedding Photography',
    date: 'A ceremony guide',
    title: 'Capturing wedding pheras with respect and clarity',
    paragraphs: [
      'The ceremony often moves quickly, so discuss its sequence with the couple or family beforehand. Knowing when key moments happen helps the photographer choose a respectful position and avoid blocking guests or the officiant.',
      'Ask for a balance of wide frames that show the mandap and close details of the rituals. Natural reactions from family add context, while thoughtful timing keeps the focus on the ceremony rather than the camera.',
    ],
  },
  {
    category: 'Wedding Films',
    date: 'A film-making guide',
    title: 'Wedding films that preserve the sound of the day',
    paragraphs: [
      'A wedding film can bring back more than the sequence of events: vows, blessings, music and the voices of family help recreate the atmosphere. Ask your film team how they capture clear audio in busy rooms and outdoor spaces.',
      'Share the moments you most want included, but leave room for unscripted scenes. Confirm the final film length, delivery format, music approach and expected handover before the celebration.',
    ],
  },
  {
    category: 'Commercial Shoots',
    date: 'A business photography guide',
    title: 'Commercial photography for businesses in Bihar and Jharkhand',
    paragraphs: [
      'A useful commercial shoot starts with its purpose: product listings, a brand campaign, a team portrait or fresh website images each need a different shot list. Define the audience, formats and where the photographs will appear before planning the set.',
      'Prepare products, people and permissions in advance, then group similar setups to use the shoot time well. A consistent visual direction gives businesses across Bihar and Jharkhand a practical library of images for marketing.',
    ],
  },
  {
    category: 'Commercial Shoots',
    date: 'A preparation checklist',
    title: 'How to prepare products for a commercial shoot',
    paragraphs: [
      'Choose the exact products and variations to photograph, clean each item, and bring backup samples when possible. Make a short list of the details customers need to see, such as texture, scale, packaging or how the product is used.',
      'Collect brand colours, approved props and reference examples before shoot day. A prepared shot list keeps the images consistent and reduces avoidable reshoots.',
    ],
  },
  {
    category: 'Commercial Shoots',
    date: 'A portrait guide',
    title: 'Natural team portraits for a local business',
    paragraphs: [
      'Business portraits feel more welcoming when people are comfortable with the setting and know how the images will be used. Choose a quiet location, allow time for small adjustments and explain the intended mood before the camera comes out.',
      'Combine a few polished portraits with natural working moments and group photographs. This gives a business flexible images for its website, team introductions and local marketing.',
    ],
  },
  {
    category: 'Pre-Wedding Photography',
    date: 'A couple session guide',
    title: 'Plan a relaxed portrait session before the wedding',
    paragraphs: [
      'Choose a location and time that feel comfortable for both of you, and plan outfits that suit the setting rather than compete with it. A simple schedule with travel and outfit-change time helps the session feel calm.',
      'Tell the photographer whether you prefer candid movement, classic portraits or a mix. The best session plan gives you a little direction while leaving space for genuine moments.',
    ],
  },
  {
    category: 'Wedding Photography',
    date: 'A lighting guide',
    title: 'Planning wedding portraits around changing light',
    paragraphs: [
      'Light changes throughout a wedding day, especially when events move between indoor rooms, open courtyards and evening celebrations. Ask your photographer to identify a few portrait locations in advance and to plan around the ceremony schedule.',
      'Keep a shaded or indoor backup in mind for strong sun or rain. Flexible options help preserve portrait time without delaying important rituals or keeping guests waiting.',
    ],
  },
  {
    category: 'Wedding Planning',
    date: 'A multi-event guide',
    title: 'Coordinating photography across a multi-day wedding',
    paragraphs: [
      'List each event, its start time, key family members and any non-negotiable rituals in one shared schedule. Decide which moments need full photography coverage and where the team can move between venues or rest.',
      'A named family contact can help the photo team find people and stay informed when timings shift. Coordination across the days creates a more complete story without making every gathering feel staged.',
    ],
  },
  {
    category: 'Wedding Keepsakes',
    date: 'An album planning guide',
    title: 'Choose wedding album photographs that tell a story',
    paragraphs: [
      'When selecting album photographs, think in sequences: anticipation, ceremony, family, celebration and quieter moments in between. A considered mix of wide scenes and close details helps the album feel like a story rather than a collection of favourites.',
      'Include the people and traditions you want future generations to remember, and avoid adding every near-duplicate frame. A focused selection makes the finished album easier to revisit.',
    ],
  },
  {
    category: 'Wedding Planning',
    date: 'A vendor conversation guide',
    title: 'Questions to ask your wedding planning and photo team',
    paragraphs: [
      'Ask who will manage the event schedule, how changes will be communicated, and which planning tasks are included. For photography, discuss coverage hours, team size, backup equipment, image delivery and how family requests will be handled.',
      'Write down the answers and responsibilities in the agreement. Clear expectations help the couple, family and suppliers work from the same plan throughout the celebration.',
    ],
  },
];

export default function BlogPage() {
  return (
    <div style={{ background: '#F8F1E5' }}>
      <section className="pt-14 pb-12 sm:pt-18 sm:pb-14" style={{ background: '#F0E5D5' }}>
        <div className="container-site">
          <div className="section-label">
            <span className="section-label-line" />
            <span className="section-label-text">The Wedding Journal</span>
          </div>
          <h1 className="section-heading mb-4">
            Notes on the art of{' '}
            <em className="font-accent italic" style={{ color: '#6B1835' }}>
              celebration.
            </em>
          </h1>
          <p className="text-sm sm:text-base font-light leading-relaxed max-w-xl" style={{ color: '#30201B' }}>
            Practical ideas for wedding planning, photography and commercial shoots in Jamui, Patna, Gaya and Deoghar, serving Bihar and Jharkhand.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {stories.map((story) => (
              <article
                key={story.title}
                className="border flex flex-col"
                style={{ background: '#F0E5D5', borderColor: '#DCC8AC' }}
              >
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-[10px] tracking-[0.2em] uppercase" style={{ color: '#6B1835' }}>
                      {story.category}
                    </span>
                    <span className="text-[10px] tracking-[0.12em] uppercase" style={{ color: '#806D5B' }}>
                      {story.date}
                    </span>
                  </div>
                  <h2 className="font-royal text-2xl sm:text-[1.7rem] leading-tight mb-4" style={{ color: '#451327' }}>
                    {story.title}
                  </h2>
                  <div className="space-y-3 text-sm font-light leading-relaxed" style={{ color: '#30201B' }}>
                    {story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 mt-6 pt-4 border-t text-xs tracking-[0.16em] uppercase"
                    style={{ color: '#6B1835', borderColor: '#DCC8AC' }}
                  >
                    Plan your celebration <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
