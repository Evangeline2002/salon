import React from 'react';
import { Link } from 'react-router-dom';
import HipstyleNavbar from './HipstyleNavbar';
import HipstyleFooter from './HipstyleFooter';

const BlogPage = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Google inks pact for new 35-storey office",
      date: "15 Jan",
      text: "That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven in place seed it second morning saying.",
      img: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop",
      category: "Travel, Lifestyle",
      comments: "03 Comments"
    },
    {
      id: 2,
      title: "Latest Trends in Hair Styling for 2024",
      date: "12 Jan",
      text: "Google inks pact for new 35-storey office. That dominion stars lights dominion divide years for fourth have don't stars is that he earth it first without heaven.",
      img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2069&auto=format&fit=crop",
      category: "Fashion, Style",
      comments: "05 Comments"
    }
  ];

  return (
    <div className="blog-page">
      <HipstyleNavbar />
      
      {/* Breadcrumb */}
      <section className="breadcrumb py-5 text-center" style={{ marginTop: '75px' }}>
        <div className="container py-5">
          <h2 className="display-4 fw-bold text-uppercase text-white serif">Our Blog</h2>
          <p className="text-white opacity-75">Home <i className="fas fa-angles-right mx-2 text-primary"></i> Our Blog</p>
        </div>
      </section>

      {/* Blog Area */}
      <section className="blog_area py-5 bg-transparent">
        <div className="container py-5">
          <div className="row">
            {/* Blog Posts */}
            <div className="col-lg-8">
              <div className="blog_left_sidebar">
                {blogPosts.map((post) => (
                   <article key={post.id} className="blog_item mb-5 bg-transparent border border-white border-opacity-10 shadow-lg rounded-4 overflow-hidden text-white transition-up" style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(10px)' }}>
                    <div className="blog_item_img position-relative">
                      <img className="card-img rounded-0" src={post.img} alt={post.title} style={{ height: '400px', objectFit: 'cover', opacity: 0.8 }} />
                      <div className="blog_item_date bg-primary text-white p-3 text-center position-absolute shadow-lg" style={{ bottom: '20px', left: '20px', borderRadius: '10px' }}>
                        <h3 className="mb-0 fw-bold">{post.date.split(' ')[0]}</h3>
                        <p className="mb-0 small">{post.date.split(' ')[1]}</p>
                      </div>
                    </div>

                    <div className="blog_details p-4">
                      <a className="d-inline-block text-decoration-none text-white hover-primary" href="#">
                        <h2 className="fw-bold mb-3 serif">{post.title}</h2>
                      </a>
                      <p className="text-muted mb-4 opacity-75">{post.text}</p>
                      <ul className="list-unstyled d-flex gap-4 border-top border-white border-opacity-10 pt-3">
                        <li><a href="#" className="text-muted text-decoration-none small"><i className="far fa-user text-primary me-2"></i> {post.category}</a></li>
                        <li><a href="#" className="text-muted text-decoration-none small"><i className="far fa-comments text-primary me-2"></i> {post.comments}</a></li>
                      </ul>
                    </div>
                  </article>
                ))}
                
                {/* Pagination */}
                <nav className="blog-pagination justify-content-center d-flex mt-5">
                  <ul className="pagination">
                    <li className="page-item"><a href="#" className="page-link bg-dark bg-opacity-50 border-secondary text-white"><i className="fas fa-chevron-left"></i></a></li>
                    <li className="page-item active"><a href="#" className="page-link bg-primary border-primary text-white">1</a></li>
                    <li className="page-item"><a href="#" className="page-link bg-dark bg-opacity-50 border-secondary text-white">2</a></li>
                    <li className="page-item"><a href="#" className="page-link bg-dark bg-opacity-50 border-secondary text-white"><i className="fas fa-chevron-right"></i></a></li>
                  </ul>
                </nav>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              <div className="blog_right_sidebar ps-lg-4 text-white">
                <aside className="single_sidebar_widget search_widget mb-5 p-4 bg-transparent border border-white border-opacity-10 rounded-4" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <h4 className="fw-bold mb-3 serif">Search</h4>
                  <div className="input-group">
                    <input type="text" className="form-control bg-dark text-white border-secondary border-opacity-25" placeholder="Search Keyword" />
                    <button className="btn btn-primary px-3" type="button" style={{ background: '#ff4d4d', border: 'none' }}><i className="fas fa-search"></i></button>
                  </div>
                </aside>

                <aside className="single_sidebar_widget post_category_widget mb-5 p-4 bg-transparent border border-white border-opacity-10 rounded-4" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <h4 className="fw-bold mb-4 border-bottom border-white border-opacity-10 pb-2 serif">Category</h4>
                  <ul className="list-unstyled">
                    {["Restaurant food (37)", "Travel news (10)", "Modern technology (03)", "Product (11)", "Inspiration (21)"].map((cat, i) => (
                      <li key={i} className="mb-3">
                        <a href="#" className="text-muted text-decoration-none d-flex justify-content-between hover-white">
                          <span>{cat.split(' (')[0]}</span>
                          <span className="text-primary fw-bold">({cat.split('(')[1]}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </aside>

                <aside className="single_sidebar_widget tag_cloud_widget p-4 bg-transparent border border-white border-opacity-10 rounded-4" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <h4 className="fw-bold mb-4 border-bottom border-white border-opacity-10 pb-2 serif">Tag Clouds</h4>
                  <div className="d-flex flex-wrap gap-2">
                    {["project", "love", "technology", "travel", "restaurant", "lifestyle", "design"].map((tag, i) => (
                      <a key={i} href="#" className="btn btn-outline-secondary border-opacity-25 btn-sm rounded-pill px-3 text-muted hover-primary">{tag}</a>
                    ))}
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HipstyleFooter />
      <style>{`
        @media (max-width: 991px) {
          .blog_right_sidebar {
            margin-top: 50px;
            padding-left: 0 !important;
          }
          .blog_item_img img {
            height: 250px !important;
          }
          .breadcrumb {
            margin-top: 60px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default BlogPage;
