import { useState } from 'react';
import paigeImg from '../../images/paige.jpg';
import josephImg from '../../images/joseph.png';
import eliImg from '../../images/eli.png';
import larissaImg from '../../images/larissa2.jpg';
import rishiImg from '../../images/rishi.png';
import greciaImg from '../../images/grecia.png';
import landonImg from '../../images/landon.jpg';
import ethanImg from '../../images/headshot tie.png';
import abigailImg from '../../images/abigail.png';
import ariellaImg from '../../images/ariella.JPG';
import sophiaImg from '../../images/sophia.jpeg';
import eileenImg from '../../images/eileen.jpeg';
// import darpanImg from '../../images/darpan.<file_type>';
import landoncImg from '../../images/landonc.jpeg';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Reveal } from './motion/Reveal';

// Template:
// import <name>Img from '../../images/<name>.<file_type>';
//   {
//     name: 'string',
//     title: 'string',
//     bio: 'string',
//     interests: 'string',
//     image: string,
//   },

const officers = [
  // {
  //   name: 'Paige Anderson',
  //   title: 'Co-President',
  //   bio: 'Graduate Student, Nuclear Engineering',
  //   interests: 'Enjoys doing research in defense.',
  //   image: paigeImg,
  // },
  // {
  //   name: 'Joseph Starr',
  //   title: 'Co-President',
  //   bio: 'Senior, Electrical Engineering',
  //   interests: 'Interested in defense work and enjoys tinkering with Arduinos.',
  //   image: josephImg,
  // },
  {
    name: 'Eli Ergas',
    title: 'President',
    bio: 'Sophomore, Statistics',
    interests: 'Aspires to build an engaged community of students passionate about national security.',
    image: eliImg,
  },
  {
    name: 'Larissa Yaksic',
    title: 'Vice President',
    bio: 'Junior, Electrical Engineering',
    interests: 'Dream is to work in National Security to guarantee safety of others.',
    image: larissaImg,
  },
  {
    name: 'Landon Coe',
    title: 'Treasurer',
    bio: 'Freshman, Computer Science & Math',
    interests: 'Enjoys reading and brings valuable experience in banking.',
    image: landoncImg,
  },
  {
    name: 'Grecia Perez',
    title: 'Competition and Community Chair',
    bio: 'Junior, Computer Science',
    interests: 'Passionate about cybersecurity, emerging technologies, and their role in advancing national security.',
    image: greciaImg,
  },
  {
    name: 'Landon Amaba',
    title: 'Conference Chair',
    bio: 'Senior, Electrical Engineering',
    interests: 'Passionate about public speaking and enjoys giving presentations.',
    image: landonImg,
  },
  {
    name: 'Abigail Alperovich',
    title: 'Social Media Manager',
    bio: 'Freshman, Psychology (BA) & Criminology',
    interests: 'Fascinated by criminal behavior and enjoys running the club’s social media.',
    image: abigailImg,
  },
  {
    name: 'Ariella Efraim',
    title: 'Webmaster',
    bio: 'Junior, Computer Science',
    interests: 'Passionate about coding, web development, and learning new technologies.',
    image: ariellaImg,
    imagePosition: 'center top',
    imageZoom: 0.88, // below 1 zooms out; the photo's own background colour fills the gap
    imageBackground: '#e9edee', // matches the photo's own background
  },
  {
    name: 'Eileen Serton',
    title: 'Speaker Events Chair',
    bio: 'Freshman, Politics, Philosophy, Economics, and Law',
    interests: 'Interested in the interdisciplinary nature of national security and learning from experts across many fields.',
    image: eileenImg,
  },
  {
    name: 'Sophia Berland',
    title: 'External Affairs Chair',
    bio: 'Junior, Political Science',
    interests: 'Passionate about foreign affairs, national security, and building connections between students and industry professionals',
    image: sophiaImg,
  },
  // {
  //   name: 'Darpan',
  //   title: 'Professional Development Chair',
  //   bio: 'string',
  //   interests: 'string',
  //   image: darpanImg,
  // },
];

export function Team() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null);

  const togglePinned = (index: number) => {
    setPinnedIndex((current) => (current === index ? null : index));
  };

  return (
    <section style={{ backgroundColor: 'var(--tac-navy-alt)' }} className="py-12 md:py-20 tac-grid-bg">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <Reveal>
            <div className="tac-eyebrow mb-4">
              <span className="tac-bracket">[</span> LEADERSHIP <span className="tac-bracket">]</span>
            </div>
          </Reveal>
          <Reveal variant="line">
            <div className="tac-divider mb-6" />
          </Reveal>
          <Reveal delay={80}>
            <p className="tac-sans" style={{ color: 'var(--tac-text-dim)', fontSize: '1.1rem', maxWidth: '40rem' }}>
              Meet the dedicated team driving UF NSC's mission forward.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
          {officers.map((officer, index) => {
            const isOpen = hoveredIndex === index || pinnedIndex === index;
            const hasInterests = Boolean(officer.interests);

            return (
              <Reveal key={index} variant="fade" delay={(index % 3) * 60} threshold={0.05} rootMargin="0px 0px 8% 0px">
              <div
                onMouseEnter={() => hasInterests && setHoveredIndex(index)}
                onMouseLeave={() => hasInterests && setHoveredIndex((current) => (current === index ? null : current))}
                onFocus={() => hasInterests && setHoveredIndex(index)}
                onBlur={() => hasInterests && setHoveredIndex((current) => (current === index ? null : current))}
                onClick={() => hasInterests && togglePinned(index)}
                onKeyDown={(e) => {
                  if (hasInterests && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    togglePinned(index);
                  }
                }}
                role={hasInterests ? 'button' : undefined}
                tabIndex={hasInterests ? 0 : undefined}
                aria-expanded={hasInterests ? isOpen : undefined}
                className="tac-card text-center"
                style={{
                  padding: '1.75rem',
                  cursor: hasInterests ? 'pointer' : undefined,
                  borderColor: isOpen ? 'var(--tac-line-strong)' : undefined,
                  transition: 'border-color 150ms ease',
                }}
              >
                <div
                  className="w-32 h-32 mx-auto mb-4 overflow-hidden"
                  style={{ border: '1px solid var(--tac-line)', backgroundColor: officer.imageBackground ?? 'var(--tac-black)', backgroundClip: 'padding-box', borderRadius: '50%' }}
                >
                  <ImageWithFallback
                    src={officer.image}
                    alt={officer.name}
                    className="w-full h-full object-cover"
                    style={
                      officer.imageZoom
                        ? { display: 'block', width: `${officer.imageZoom * 100}%`, height: 'auto', margin: '0 auto' }
                        : { objectPosition: officer.imagePosition }
                    }
                  />
                </div>
                <h3 className="font-mono mb-1" style={{ color: 'var(--tac-text)' }}>{officer.name}</h3>
                {officer.title && (
                  <p className="text-sm mb-2" style={{ color: 'var(--tac-accent)' }}>{officer.title}</p>
                )}
                {officer.bio && (
                  <p className="tac-sans text-sm" style={{ color: 'var(--tac-text-dim)', lineHeight: 1.6 }}>
                    {officer.bio}
                  </p>
                )}
                {hasInterests && (
                  <div
                    className="overflow-hidden"
                    style={{
                      maxHeight: isOpen ? '160px' : '0px',
                      opacity: isOpen ? 1 : 0,
                      marginTop: isOpen ? '1rem' : '0px',
                      paddingTop: isOpen ? '1rem' : '0px',
                      borderTop: isOpen ? '1px solid var(--tac-line)' : '1px solid transparent',
                      transition: 'max-height 300ms ease-out, opacity 300ms ease-out, margin-top 300ms ease-out, padding-top 300ms ease-out',
                    }}
                  >
                    <p className="tac-sans text-sm" style={{ color: 'var(--tac-text-dim)', lineHeight: 1.6 }}>
                      {officer.interests}
                    </p>
                  </div>
                )}
              </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
