import React, { useState } from 'react';
import { Menu, X, ArrowRight, Sparkles, Code2, Palette } from 'lucide-react';

export default function PortfolioWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  const portfolioItems = [
    {
      id: 1,
      title: 'Donut Design Series',
      category: 'product',
      description: '3D rendered product designs with vibrant color palettes. Trending social media content.',
      image: 'url1',
      tags: ['3D Design', 'Social Media', 'Product Visualization'],
      featured: true
    },
    {
      id: 2,
      title: 'DOT & KEY Skincare Line',
      category: 'commercial',
      description: 'Professional skincare product photography & design. Commercial client work for leading beauty brand.',
      image: 'url2',
      tags: ['Commercial Design', 'Product Marketing', 'Brand Strategy'],
      featured: true
    },
    {
      id: 3,
      title: 'AGENT FLOW Website',
      category: 'web',
      description: 'Modern B2B SaaS landing page. Dark theme with conversion-focused layout. Live demo integration.',
      image: 'url3',
      tags: ['Web Design', 'SaaS', 'UX/UI'],
      featured: true
    },
    {
      id: 4,
      title: 'AI/ML Portfolio',
      category: 'web',
      description: 'Clean minimalist portfolio showcasing technical projects. Professional yet personable design.',
      image: 'url4',
      tags: ['Web Design', 'Portfolio', 'Minimalist'],
      featured: true
    }
  ];

  const services = [
    {
      icon: '🎨',
      title: 'Product Design',
      description: 'High-fidelity product mockups, 3D visualization, and commercial-grade design work.'
    },
    {
      icon: '🌐',
      title: 'Web & UI Design',
      description: 'Website design, landing pages, user interfaces. Conversion-focused and aesthetically stunning.'
    },
    {
      icon: '✨',
      title: 'Brand Design',
      description: 'Complete brand identity, visual systems, color palettes, and design guidelines.'
    },
    {
      icon: '🎬',
      title: 'Motion & Animation',
      description: 'Transitions, animations, interactive elements. Making designs come alive.'
    }
  ];

  return (
    <div style={{ background: '#1a0f0f' }}>
      {/* Navigation */}
      <nav style={{
        background: 'rgba(61, 30, 39, 0.95)',
        backdropFilter: 'blur(10px)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        borderBottom: '1px solid rgba(212, 165, 116, 0.1)'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2rem' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '80px'
          }}>
            {/* Logo */}
            <div style={{
              fontSize: '24px',
              fontWeight: '700',
              background: 'linear-gradient(135deg, #f5f1e8 0%, #d4a574 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-1px'
            }}>
              BULBUL
            </div>

            {/* Desktop Menu */}
            <div style={{
              display: 'flex',
              gap: '3rem',
              alignItems: 'center'
            }}>
              {['Work', 'About', 'Services', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  style={{
                    color: '#d4a574',
                    textDecoration: 'none',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'color 0.3s'
                  }}
                  onMouseEnter={(e) => e.target.style.color = '#f5f1e8'}
                  onMouseLeave={(e) => e.target.style.color = '#d4a574'}
                >
                  {item}
                </a>
              ))}
              <button style={{
                background: 'linear-gradient(135deg, #d4a574 0%, #c4956d 100%)',
                color: '#1a0f0f',
                border: 'none',
                padding: '12px 28px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'transform 0.3s, opacity 0.3s'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
              >
                Let's Work
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - About Me Introduction */}
      <section style={{
        background: 'linear-gradient(135deg, rgba(61, 30, 39, 0.6) 0%, rgba(30, 15, 15, 0.8) 100%)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Grid */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'linear-gradient(0deg, rgba(212, 165, 116, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 165, 116, 0.02) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          opacity: 0.3
        }}></div>

        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 2rem',
          position: 'relative',
          zIndex: 10,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center',
          width: '100%'
        }}>
          {/* Left Side - Text */}
          <div>
            <div style={{
              display: 'inline-block',
              background: 'rgba(212, 165, 116, 0.1)',
              border: '1px solid rgba(212, 165, 116, 0.3)',
              borderRadius: '50px',
              padding: '8px 16px',
              marginBottom: '2rem',
              fontSize: '12px',
              fontWeight: '600',
              color: '#d4a574',
              letterSpacing: '1px'
            }}>
              ✨ UI/UX DESIGNER & DIGITAL ARTIST
            </div>

            <h1 style={{
              fontSize: '64px',
              fontWeight: '700',
              color: '#f5f1e8',
              lineHeight: '1.2',
              marginBottom: '1.5rem',
              letterSpacing: '-2px'
            }}>
              I build <span style={{ color: '#d4a574' }}>intelligent</span> design systems
            </h1>

            <p style={{
              fontSize: '18px',
              color: '#b8b0a0',
              lineHeight: '1.8',
              marginBottom: '2rem',
              maxWidth: '500px'
            }}>
              Prefinal year engineering student. I design conversational agents for small businesses, create trending product visuals, and build modern web experiences. From Canva to code—I make machines beautiful.
            </p>

            <div style{{
              display: 'flex',
              gap: '1rem',
              marginBottom: '3rem'
            }}>
              {['AI Agents', 'Product Design', '3D Viz', 'Web Design'].map((skill) => (
                <div
                  key={skill}
                  style={{
                    background: 'rgba(212, 165, 116, 0.1)',
                    border: '1px solid rgba(212, 165, 116, 0.2)',
                    color: '#d4a574',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: '500'
                  }}
                >
                  {skill}
                </div>
              ))}
            </div>

            <div style={{
              display: 'flex',
              gap: '1rem'
            }}>
              <button style={{
                background: 'linear-gradient(135deg, #d4a574 0%, #c4956d 100%)',
                color: '#1a0f0f',
                border: 'none',
                padding: '16px 32px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-3px)'}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
              >
                View My Work <ArrowRight size={18} />
              </button>
              <button style={{
                background: 'transparent',
                color: '#d4a574',
                border: '2px solid rgba(212, 165, 116, 0.3)',
                padding: '14px 30px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = '#d4a574';
                e.target.style.background = 'rgba(212, 165, 116, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = 'rgba(212, 165, 116, 0.3)';
                e.target.style.background = 'transparent';
              }}
              >
                Let's Connect
              </button>
            </div>

            {/* Stats */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2rem',
              marginTop: '4rem'
            }}>
              {[
                { number: '6+', label: 'Design Projects' },
                { number: '2', label: 'Live Websites' },
                { number: '∞', label: 'Creativity' }
              ].map((stat) => (
                <div key={stat.label}>
                  <div style={{
                    fontSize: '32px',
                    fontWeight: '700',
                    color: '#d4a574',
                    marginBottom: '0.5rem'
                  }}>
                    {stat.number}
                  </div>
                  <div style={{
                    fontSize: '13px',
                    color: '#8b8078',
                    fontWeight: '500'
                  }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Visual */}
          <div style={{
            position: 'relative',
            height: '500px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {/* 3D Card Effect */}
            <div style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              background: 'linear-gradient(135deg, rgba(212, 165, 116, 0.15) 0%, rgba(212, 165, 116, 0.05) 100%)',
              borderRadius: '20px',
              border: '1px solid rgba(212, 165, 116, 0.2)',
              backdropFilter: 'blur(10px)',
              transform: 'perspective(1000px) rotateX(5deg) rotateY(-5deg)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.6)'
            }}>
              {/* Inner Content */}
              <div style={{
                padding: '3rem',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center'
              }}>
                <Sparkles size={48} color="#d4a574" style={{ marginBottom: '1.5rem', opacity: 0.8 }} />
                <p style={{
                  color: '#d4a574',
                  fontSize: '14px',
                  fontWeight: '600',
                  letterSpacing: '2px',
                  marginBottom: '1rem',
                  textTransform: 'uppercase'
                }}>
                  Crafting Digital Experiences
                </p>
                <p style={{
                  color: '#b8b0a0',
                  fontSize: '16px',
                  lineHeight: '1.6'
                }}>
                  From trendy product designs to production-grade websites. Every pixel serves a purpose.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" style={{
        background: '#0a0505',
        padding: '6rem 2rem',
        borderTop: '1px solid rgba(212, 165, 116, 0.1)'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ marginBottom: '4rem' }}>
            <h2 style={{
              fontSize: '48px',
              fontWeight: '700',
              color: '#f5f1e8',
              marginBottom: '1rem',
              letterSpacing: '-1px'
            }}>
              Featured Work
            </h2>
            <p style={{
              fontSize: '16px',
              color: '#8b8078',
              maxWidth: '500px'
            }}>
              A curated selection of my most impactful design work—from viral social media designs to production websites.
            </p>
          </div>

          {/* Portfolio Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '2rem'
          }}>
            {/* Donut Design */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(212, 165, 116, 0.1) 0%, rgba(212, 165, 116, 0.05) 100%)',
              borderRadius: '16px',
              border: '1px solid rgba(212, 165, 116, 0.2)',
              overflow: 'hidden',
              transition: 'all 0.4s',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.5)';
              e.currentTarget.style.transform = 'translateY(-8px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.2)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              <div style={{
                background: 'linear-gradient(135deg, #e85d8f 0%, #f5b74d 50%, #85d65f 100%)',
                height: '300px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '64px',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  width: '200px',
                  height: '200px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%',
                  animation: 'float 6s ease-in-out infinite'
                }}></div>
                🍩
              </div>
              <div style={{ padding: '2rem' }}>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  color: '#f5f1e8',
                  marginBottom: '0.5rem'
                }}>
                  Donut Design Series
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: '#8b8078',
                  marginBottom: '1.5rem',
                  lineHeight: '1.6'
                }}>
                  5 trending 3D product designs with vibrant color palettes. Each variant showcases different flavor profiles with stunning visual hierarchy.
                </p>
                <div style={{
                  display: 'flex',
                  gap: '0.75rem',
                  flexWrap: 'wrap'
                }}>
                  {['3D Design', 'Social Media', 'Trending'].map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: '12px',
                        color: '#d4a574',
                        background: 'rgba(212, 165, 116, 0.1)',
                        padding: '4px 12px',
                        borderRadius: '4px',
                        border: '1px solid rgba(212, 165, 116, 0.2)'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* DOT & KEY */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(212, 165, 116, 0.1) 0%, rgba(212, 165, 116, 0.05) 100%)',
              borderRadius: '16px',
              border: '1px solid rgba(212, 165, 116, 0.2)',
              overflow: 'hidden',
              transition: 'all 0.4s',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.5)';
              e.currentTarget.style.transform = 'translateY(-8px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.2)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              <div style={{
                background: 'linear-gradient(135deg, #ff6b9d 0%, #ffa500 50%, #4ecdc4 100%)',
                height: '300px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '64px',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  width: '200px',
                  height: '200px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%',
                  animation: 'float 6s ease-in-out infinite'
                }}></div>
                ✨
              </div>
              <div style={{ padding: '2rem' }}>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  color: '#f5f1e8',
                  marginBottom: '0.5rem'
                }}>
                  DOT & KEY Skincare
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: '#8b8078',
                  marginBottom: '1.5rem',
                  lineHeight: '1.6'
                }}>
                  6 professional product designs for a leading beauty brand. Premium photography styling with ingredient visuals and benefits hierarchy.
                </p>
                <div style={{
                  display: 'flex',
                  gap: '0.75rem',
                  flexWrap: 'wrap'
                }}>
                  {['Commercial', 'Beauty', 'Professional'].map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: '12px',
                        color: '#d4a574',
                        background: 'rgba(212, 165, 116, 0.1)',
                        padding: '4px 12px',
                        borderRadius: '4px',
                        border: '1px solid rgba(212, 165, 116, 0.2)'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* AGENT FLOW Website */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(212, 165, 116, 0.1) 0%, rgba(212, 165, 116, 0.05) 100%)',
              borderRadius: '16px',
              border: '1px solid rgba(212, 165, 116, 0.2)',
              overflow: 'hidden',
              transition: 'all 0.4s',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.5)';
              e.currentTarget.style.transform = 'translateY(-8px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.2)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              <div style={{
                background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
                height: '300px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '64px',
                position: 'relative',
                overflow: 'hidden',
                color: '#d4a574'
              }}>
                <div style={{
                  position: 'absolute',
                  width: '200px',
                  height: '200px',
                  background: 'rgba(212, 165, 116, 0.1)',
                  borderRadius: '50%',
                  animation: 'float 6s ease-in-out infinite'
                }}></div>
                💬
              </div>
              <div style={{ padding: '2rem' }}>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  color: '#f5f1e8',
                  marginBottom: '0.5rem'
                }}>
                  AGENT FLOW Website
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: '#8b8078',
                  marginBottom: '1.5rem',
                  lineHeight: '1.6'
                }}>
                  Modern B2B SaaS landing page with dark theme, live AI agent demo, and conversion-focused layout. 6 industry solutions.
                </p>
                <div style={{
                  display: 'flex',
                  gap: '0.75rem',
                  flexWrap: 'wrap'
                }}>
                  {['Web Design', 'SaaS', 'Interactive'].map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: '12px',
                        color: '#d4a574',
                        background: 'rgba(212, 165, 116, 0.1)',
                        padding: '4px 12px',
                        borderRadius: '4px',
                        border: '1px solid rgba(212, 165, 116, 0.2)'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* AI/ML Portfolio */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(212, 165, 116, 0.1) 0%, rgba(212, 165, 116, 0.05) 100%)',
              borderRadius: '16px',
              border: '1px solid rgba(212, 165, 116, 0.2)',
              overflow: 'hidden',
              transition: 'all 0.4s',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.5)';
              e.currentTarget.style.transform = 'translateY(-8px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.2)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              <div style={{
                background: 'linear-gradient(135deg, #f5f1e8 0%, #d4a574 100%)',
                height: '300px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '64px',
                position: 'relative',
                overflow: 'hidden',
                color: '#1a0f0f'
              }}>
                <div style={{
                  position: 'absolute',
                  width: '200px',
                  height: '200px',
                  background: 'rgba(26, 15, 15, 0.1)',
                  borderRadius: '50%',
                  animation: 'float 6s ease-in-out infinite'
                }}></div>
                🧠
              </div>
              <div style={{ padding: '2rem' }}>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  color: '#f5f1e8',
                  marginBottom: '0.5rem'
                }}>
                  AI/ML Portfolio
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: '#8b8078',
                  marginBottom: '1.5rem',
                  lineHeight: '1.6'
                }}>
                  Clean, minimalist portfolio website showcasing technical projects. Professional yet personable design with tech stack highlights.
                </p>
                <div style={{
                  display: 'flex',
                  gap: '0.75rem',
                  flexWrap: 'wrap'
                }}>
                  {['Web Design', 'Portfolio', 'Minimalist'].map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: '12px',
                        color: '#d4a574',
                        background: 'rgba(212, 165, 116, 0.1)',
                        padding: '4px 12px',
                        borderRadius: '4px',
                        border: '1px solid rgba(212, 165, 116, 0.2)'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" style={{
        background: 'linear-gradient(135deg, rgba(61, 30, 39, 0.6) 0%, rgba(30, 15, 15, 0.8) 100%)',
        padding: '6rem 2rem',
        borderTop: '1px solid rgba(212, 165, 116, 0.1)'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ marginBottom: '4rem' }}>
            <h2 style={{
              fontSize: '48px',
              fontWeight: '700',
              color: '#f5f1e8',
              marginBottom: '1rem',
              letterSpacing: '-1px'
            }}>
              What I Offer
            </h2>
            <p style={{
              fontSize: '16px',
              color: '#8b8078',
              maxWidth: '500px'
            }}>
              End-to-end design services tailored to your brand and business goals.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem'
          }}>
            {services.map((service, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(212, 165, 116, 0.05)',
                  border: '1px solid rgba(212, 165, 116, 0.2)',
                  borderRadius: '12px',
                  padding: '2rem',
                  transition: 'all 0.3s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.5)';
                  e.currentTarget.style.background = 'rgba(212, 165, 116, 0.1)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.2)';
                  e.currentTarget.style.background = 'rgba(212, 165, 116, 0.05)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{
                  fontSize: '32px',
                  marginBottom: '1rem'
                }}>
                  {service.icon}
                </div>
                <h3 style={{
                  fontSize: '16px',
                  fontWeight: '700',
                  color: '#f5f1e8',
                  marginBottom: '0.75rem'
                }}>
                  {service.title}
                </h3>
                <p style={{
                  fontSize: '13px',
                  color: '#8b8078',
                  lineHeight: '1.6'
                }}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" style={{
        background: 'linear-gradient(135deg, #d4a574 0%, #c4956d 100%)',
        padding: '6rem 2rem',
        borderTop: '1px solid rgba(212, 165, 116, 0.1)'
      }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{
            fontSize: '48px',
            fontWeight: '700',
            color: '#1a0f0f',
            marginBottom: '1.5rem',
            letterSpacing: '-1px'
          }}>
            Ready to Create Something Extraordinary?
          </h2>
          <p style={{
            fontSize: '18px',
            color: 'rgba(26, 15, 15, 0.8)',
            marginBottom: '3rem',
            maxWidth: '600px',
            margin: '0 auto 3rem',
            lineHeight: '1.6'
          }}>
            Whether you need a stunning website, product design, or complete brand identity—let's build something that stands out. I'm available for freelance projects and full-time opportunities.
          </p>
          <div style={{
            display: 'flex',
            gap: '1.5rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button style={{
              background: '#1a0f0f',
              color: '#d4a574',
              border: 'none',
              padding: '16px 40px',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-3px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Get in Touch
            </button>
            <button style={{
              background: 'transparent',
              color: '#1a0f0f',
              border: '2px solid #1a0f0f',
              padding: '14px 38px',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(26, 15, 15, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
            }}
            >
              View Live Sites
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        background: '#0a0505',
        border: '1px solid rgba(212, 165, 116, 0.1)',
        padding: '3rem 2rem'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '3rem',
            marginBottom: '3rem'
          }}>
            <div>
              <div style={{
                fontSize: '18px',
                fontWeight: '700',
                background: 'linear-gradient(135deg, #f5f1e8 0%, #d4a574 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '1rem'
              }}>
                BULBUL
              </div>
              <p style={{
                fontSize: '13px',
                color: '#8b8078',
                lineHeight: '1.6'
              }}>
                UI/UX Designer & Digital Artist crafting beautiful, functional designs.
              </p>
            </div>
            <div>
              <h4 style={{
                fontSize: '14px',
                fontWeight: '700',
                color: '#d4a574',
                marginBottom: '1rem'
              }}>
                Work
              </h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {['Portfolio', 'Case Studies', 'Live Demo'].map((item) => (
                  <li key={item} style={{ marginBottom: '0.5rem' }}>
                    <a style={{
                      fontSize: '13px',
                      color: '#8b8078',
                      textDecoration: 'none',
                      cursor: 'pointer',
                      transition: 'color 0.3s'
                    }}
                    onMouseEnter={(e) => e.target.style.color = '#d4a574'}
                    onMouseLeave={(e) => e.target.style.color = '#8b8078'}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 style={{
                fontSize: '14px',
                fontWeight: '700',
                color: '#d4a574',
                marginBottom: '1rem'
              }}>
                Connect
              </h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {['LinkedIn', 'Twitter', 'Email'].map((item) => (
                  <li key={item} style={{ marginBottom: '0.5rem' }}>
                    <a style={{
                      fontSize: '13px',
                      color: '#8b8078',
                      textDecoration: 'none',
                      cursor: 'pointer',
                      transition: 'color 0.3s'
                    }}
                    onMouseEnter={(e) => e.target.style.color = '#d4a574'}
                    onMouseLeave={(e) => e.target.style.color = '#8b8078'}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 style={{
                fontSize: '14px',
                fontWeight: '700',
                color: '#d4a574',
                marginBottom: '1rem'
              }}>
                Projects
              </h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {['AGENT FLOW', 'AI/ML Portfolio', 'Design Work'].map((item) => (
                  <li key={item} style={{ marginBottom: '0.5rem' }}>
                    <a style={{
                      fontSize: '13px',
                      color: '#8b8078',
                      textDecoration: 'none',
                      cursor: 'pointer',
                      transition: 'color 0.3s'
                    }}
                    onMouseEnter={(e) => e.target.style.color = '#d4a574'}
                    onMouseLeave={(e) => e.target.style.color = '#8b8078'}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div style={{
            borderTop: '1px solid rgba(212, 165, 116, 0.1)',
            paddingTop: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <p style={{
              fontSize: '13px',
              color: '#8b8078'
            }}>
              © 2026 Bulbul Malik. All rights reserved. Built with creativity and code.
            </p>
            <div style={{
              display: 'flex',
              gap: '2rem'
            }}>
              {['Privacy', 'Terms', 'Sitemap'].map((item) => (
                <a
                  key={item}
                  style={{
                    fontSize: '13px',
                    color: '#8b8078',
                    textDecoration: 'none',
                    cursor: 'pointer',
                    transition: 'color 0.3s'
                  }}
                  onMouseEnter={(e) => e.target.style.color = '#d4a574'}
                  onMouseLeave={(e) => e.target.style.color = '#8b8078'}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
        }
        a {
          color: inherit;
        }
        button {
          font-family: inherit;
        }
      `}</style>
    </div>
  );
}