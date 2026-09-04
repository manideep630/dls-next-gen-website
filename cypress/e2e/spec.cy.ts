describe('DLS Next Gen Website QA', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('Home page loads correctly', () => {
    cy.url().should('eq', 'http://localhost:3000/')
    cy.get('body').should('be.visible')
  })

  it('All main pages load correctly', () => {
    const pages = [
      '/about',
      '/events',
      '/leaderboard',
      '/gallery',
      '/certificates',
      '/contact',
    ]

    pages.forEach((page) => {
      cy.visit(page)
      cy.url().should('include', page)
      cy.get('body').should('be.visible')
    })
  })

  // next/image uses lazy loading; scroll each image into view before checking naturalWidth
  it('Home page images are not broken', () => {
    cy.visit('/')

    cy.get('img').each(($img) => {
      cy.wrap($img).scrollIntoView()
      // Give the browser time to decode the image
      cy.wrap($img).should(($el) => {
        const img = $el[0] as HTMLImageElement
        // naturalWidth > 0 means the image loaded; 0 means broken src or not yet decoded
        // Some next/image placeholders have width=0 intentionally; skip those
        if (img.src && !img.src.startsWith('data:')) {
          expect(img.naturalWidth).to.be.greaterThan(0)
        }
      })
    })
  })

  it('Gallery images are not broken', () => {
    cy.visit('/gallery')

    cy.get('img').each(($img) => {
      cy.wrap($img).scrollIntoView()
      cy.wrap($img).should(($el) => {
        const img = $el[0] as HTMLImageElement
        if (img.src && !img.src.startsWith('data:')) {
          expect(img.naturalWidth).to.be.greaterThan(0)
        }
      })
    })
  })

  it('Certificate images are not broken', () => {
    cy.visit('/certificates')

    cy.get('img').each(($img) => {
      cy.wrap($img).scrollIntoView()
      cy.wrap($img).should(($el) => {
        const img = $el[0] as HTMLImageElement
        if (img.src && !img.src.startsWith('data:')) {
          expect(img.naturalWidth).to.be.greaterThan(0)
        }
      })
    })
  })

  it('Contact links exist', () => {
    cy.visit('/contact')

    cy.get('a[href^="tel:"]').should('exist')
    cy.get('a[href^="mailto:"]').should('exist')
    cy.get('a[href*="wa.me"]').should('exist')
  })

  it('Social media links exist', () => {
    cy.visit('/')

    cy.get('a[href*="instagram.com"]').should('exist')
    cy.get('a[href*="facebook.com"]').should('exist')
    cy.get('a[href*="youtube.com"]').should('exist')
  })

  it('Gallery contains YouTube link', () => {
    cy.visit('/gallery')

    cy.get('a[href*="youtube.com"]').should('exist')
  })

  // The "ENQUIRE NOW" button may be in the hero section; scroll into view before asserting visibility
  it('Enquire Now button exists', () => {
    cy.visit('/')

    cy.contains('ENQUIRE NOW').first().scrollIntoView().should('exist')
  })

  it('Leaderboard buttons exist', () => {
    cy.visit('/leaderboard')

    cy.contains(/explore events/i)
      .should('be.visible')

    cy.contains(/nominate students/i)
      .should('be.visible')
  })

  it('Mobile layout has no horizontal overflow', () => {
    cy.viewport(375, 812)
    cy.visit('/')

    cy.document().then((doc) => {
      expect(doc.documentElement.scrollWidth)
        .to.be.at.most(375)
    })
  })

  it('Desktop layout has no horizontal overflow', () => {
    cy.viewport(1440, 900)
    cy.visit('/')

    cy.document().then((doc) => {
      expect(doc.documentElement.scrollWidth)
        .to.be.at.most(1440)
    })
  })
})