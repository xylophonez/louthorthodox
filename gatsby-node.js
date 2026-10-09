/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-node/
 */

const path = require(`path`)
const { createFilePath } = require(`gatsby-source-filesystem`)

// Define templates
const blogPost = path.resolve(`./src/templates/blog-post.js`)
const videoPage = path.resolve(`./src/templates/video-page.js`)
const galleryPage = path.resolve(`./src/templates/gallery-page.js`)

/**
 * @type {import('gatsby').GatsbyNode['createPages']}
 */
exports.createPages = async ({ graphql, actions, reporter }) => {
  const { createPage } = actions

  // Get all markdown blog posts, videos, and galleries
  const result = await graphql(`
    {
      allMarkdownRemark(
        filter: { fields: { slug: { ne: null } } }
        sort: { frontmatter: { date: ASC } }
        limit: 1000
      ) {
        nodes {
          id
          fields {
            slug
          }
        }
      }
      allVideosJson {
        nodes {
          videos {
            id
          }
        }
      }
      galleriesJson {
        galleries {
          id
        }
      }
    }
  `)

  if (result.errors) {
    reporter.panicOnBuild(
      `There was an error loading your blog posts`,
      result.errors
    )
    return
  }

  const posts = result.data.allMarkdownRemark.nodes
  const videos = result.data.allVideosJson.nodes[0]?.videos || []
  const galleries = result.data.galleriesJson?.galleries || []

  // Create blog posts pages
  // But only if there's at least one markdown file found at "content/blog" (defined in gatsby-config.js)
  // `context` is available in the template as a prop and as a variable in GraphQL

  // Create video pages
  videos.forEach(video => {
    createPage({
      path: `/videos/${video.id}`,
      component: videoPage,
      context: {
        id: video.id,
      },
    })
  })

  // Create gallery pages
  galleries.forEach(gallery => {
    createPage({
      path: `/galleries/${gallery.id}`,
      component: galleryPage,
      context: {
        id: gallery.id,
      },
    })
  })

  if (posts.length > 0) {
    posts.forEach((post, index) => {
      const previousPostId = index === 0 ? null : posts[index - 1].id
      const nextPostId = index === posts.length - 1 ? null : posts[index + 1].id

      createPage({
        path: post.fields.slug,
        component: blogPost,
        context: {
          id: post.id,
          previousPostId,
          nextPostId,
        },
      })
    })
  }
}

/**
 * @type {import('gatsby').GatsbyNode['onCreateNode']}
 */
exports.onCreateNode = ({ node, actions, getNode }) => {
  const { createNodeField } = actions

  if (node.internal.type === `MarkdownRemark`) {
    if (getNode(node.parent)?.sourceInstanceName !== `blog`) return
    const value = createFilePath({ node, getNode })
    // Prefix blog post paths with /blog
    const slug = `/blog${value}`

    createNodeField({
      name: `slug`,
      node,
      value: slug,
    })
  }
}

/**
 * @type {import('gatsby').GatsbyNode['createSchemaCustomization']}
 */
exports.createSchemaCustomization = ({ actions }) => {
  const { createTypes, createFieldExtension } = actions

  // Create a field extension to resolve video file paths
  createFieldExtension({
    name: "videoFile",
    extend: () => ({
      resolve: async (source, args, context, info) => {
        if (!source.filename) {
          return null
        }

        const videoFile = await context.nodeModel.findOne({
          type: "File",
          query: {
            filter: {
              sourceInstanceName: { eq: "videos" },
              base: { eq: source.filename },
            },
          },
        })

        if (!videoFile) {
          console.warn(`No video file found for filename: ${source.filename}`)
          return null
        }

        return videoFile
      },
    }),
  })

  createFieldExtension({
    name: "thumbnailFile",
    extend: () => ({
      resolve: async (source, args, context, info) => {
        if (!source.filename) {
          return null
        }

        // Convert video filename to thumbnail filename (e.g., video.mp4 -> video.png)
        const thumbnailFilename = source.filename.replace(/\.[^.]+$/, ".png")

        const thumbnailFile = await context.nodeModel.findOne({
          type: "File",
          query: {
            filter: {
              sourceInstanceName: { eq: "videos" },
              base: { eq: thumbnailFilename },
            },
          },
        })

        if (!thumbnailFile) {
          console.warn(`No thumbnail file found for video: ${source.filename}`)
          return null
        }

        return thumbnailFile
      },
    }),
  })

  // Explicitly define the siteMetadata {} object
  // This way those will always be defined even if removed from gatsby-config.js

  // Also explicitly define the Markdown frontmatter
  // This way the "MarkdownRemark" queries will return `null` even when no
  // blog posts are stored inside "content/blog" instead of returning an error

  createTypes(`
    type File implements Node

    type SiteSiteMetadata {
      author: Author
      siteUrl: String
      social: Social
    }

    type Author {
      name: String
      summary: String
    }

    type Social {
      twitter: String
    }

    type MarkdownRemark implements Node {
      frontmatter: Frontmatter
      fields: Fields
    }

    type Frontmatter {
      key: String
      subtitle: String
      banner: File @fileByRelativePath
      title: String
      description: String
      date: Date @dateformat
    }

    type Fields {
      slug: String
    }

    type VideosJson implements Node {
      videos: [VideosJsonVideos]
    }

    type VideosJsonVideos {
      id: String!
      title: String!
      timestamp: String!
      description: String
      category: String!
      filename: String!
      file: File @videoFile
      thumbnailFile: File @thumbnailFile
    }

    type GalleriesJson implements Node {
      galleries: [Gallery]!
    }

    type Gallery {
      id: String!
      title: String!
      description: String
      timestamp: Date! @dateformat(formatString: "YYYY-MM-DD")
      category: String!
      images: [GalleryImage]
    }

    type GalleryImage {
      filename: String!
      caption: String
      order: Int
    }
  `)
}
