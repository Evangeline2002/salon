import React from 'react';
import HipstyleNavbar from './HipstyleNavbar';
import HipstyleFooter from './HipstyleFooter';

const SingleBlogPage = () => {
  return (
    <div className="single-blog-page">
      <HipstyleNavbar />

      {/* Breadcrumb */}
      <section className="breadcrumb py-5 bg-dark text-white text-center" style={{ marginTop: '80px' }}>
        <div className="container py-5">
          <h2 className="display-4 fw-bold text-uppercase">Blog Single</h2>
          <p className="opacity-75">Home <i className="fas fa-angles-right mx-2"></i> Blog Single</p>
        </div>
      </section>

      {/* Single Blog Area */}
      <section className="blog_area single-post-area py-5 bg-transparent">
        <div className="container py-5">
          <div className="row">
            {/* Main Post Content */}
            <div className="col-lg-8 posts-list text-white">
               <div className="single-post bg-dark bg-opacity-25 border border-secondary border-opacity-10 shadow-lg rounded-4 overflow-hidden mb-5">
                  <div className="feature-img">
                     <img className="img-fluid w-100" src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop" alt="Blog Feature" style={{ height: '450px', objectFit: 'cover' }} />
                  </div>
                  <div className="blog_details p-4 p-md-5">
                     <h2 className="fw-bold mb-4">Second divided from form fish beast made every of seas all gathered us saying he our</h2>
                     <ul className="list-unstyled d-flex gap-4 mb-4 border-bottom border-secondary border-opacity-25 pb-3">
                        <li><a href="#" className="text-muted text-decoration-none small"><i className="far fa-user text-primary me-2"></i> Travel, Lifestyle</a></li>
                        <li><a href="#" className="text-muted text-decoration-none small"><i className="far fa-comments text-primary me-2"></i> 03 Comments</a></li>
                     </ul>
                     <p className="excert text-muted lh-lg mb-4 opacity-75">
                        MCSE boot camps have its supporters and its detractors. Some people do not understand why you
                        should have to spend money on boot camp when you can get the MCSE study materials yourself at a
                        fraction of the camp price. However, who has the willpower
                     </p>
                     <p className="text-muted lh-lg mb-4 opacity-75">
                        MCSE boot camps have its supporters and its detractors. Some people do not understand why you
                        should have to spend money on boot camp when you can get the MCSE study materials yourself at a
                        fraction of the camp price. However, who has the willpower to actually sit through a
                        self-imposed MCSE training. who has the willpower to actually
                     </p>
                     <div className="quote-wrapper bg-dark bg-opacity-50 p-4 rounded-4 border-start border-primary border-5 mb-4 italic shadow-lg">
                        <div className="quotes text-white fw-medium opacity-90">
                           "MCSE boot camps have its supporters and its detractors. Some people do not understand why you
                           should have to spend money on boot camp when you can get the MCSE study materials yourself at
                           a fraction of the camp price. However, who has the willpower to actually sit through a
                           self-imposed MCSE training."
                        </div>
                     </div>
                     <p className="text-muted lh-lg mb-0 opacity-75">
                        MCSE boot camps have its supporters and its detractors. Some people do not understand why you
                        should have to spend money on boot camp when you can get the MCSE study materials yourself at a
                        fraction of the camp price. However, who has the willpower to actually sit through a
                        self-imposed MCSE training. who has the willpower to actually
                     </p>
                  </div>
               </div>

               {/* Navigation & Author */}
               <div className="navigation-top py-4 border-top border-bottom border-secondary border-opacity-25 mb-5">
                  <div className="d-sm-flex justify-content-between text-center align-items-center">
                     <p className="like-info text-muted mb-sm-0"><i className="far fa-heart text-primary me-2"></i> Lily and 4 people like this</p>
                     <ul className="list-unstyled d-flex gap-3 mb-0 justify-content-center">
                        <li><a href="#" className="text-muted hover-primary"><i className="fab fa-facebook-f"></i></a></li>
                        <li><a href="#" className="text-muted hover-primary"><i className="fab fa-twitter"></i></a></li>
                        <li><a href="#" className="text-muted hover-primary"><i className="fab fa-dribbble"></i></a></li>
                        <li><a href="#" className="text-muted hover-primary"><i className="fab fa-behance"></i></a></li>
                     </ul>
                  </div>
               </div>

               <div className="blog-author bg-dark bg-opacity-50 border border-secondary border-opacity-10 p-4 rounded-4 d-flex align-items-center gap-4 mb-5 shadow-lg">
                  <img src="https://i.pravatar.cc/100?u=author" className="rounded-circle shadow-lg border border-primary border-2" alt="Author" width="100" height="100" />
                  <div className="media-body">
                     <a href="#" className="text-decoration-none text-white"><h4 className="fw-bold mb-2">Harvard Milan</h4></a>
                     <p className="text-muted small mb-0 opacity-75">Second divided from form fish beast made. Every of seas all gathered use saying you're, he our dominion twon Second divided from</p>
                  </div>
               </div>

               {/* Comments Area */}
               <div className="comments-area mb-5">
                  <h4 className="fw-bold mb-4">05 Comments</h4>
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="comment-list mb-4 p-4 bg-dark bg-opacity-25 border border-secondary border-opacity-10 shadow-lg rounded-4 border-start border-primary border-4">
                       <div className="single-comment d-flex gap-3">
                          <div className="thumb">
                             <img src={`https://i.pravatar.cc/60?u=user${i}`} className="rounded-circle shadow-lg border border-primary border-2" alt="User" />
                          </div>
                          <div className="desc flex-grow-1">
                             <p className="comment text-muted small mb-3 opacity-75">
                                Multiply sea night grass fourth day sea lesser rule open subdue female fill which them
                                Blessed, give fill lesser bearing multiply sea night grass fourth day sea lesser
                             </p>
                             <div className="d-flex justify-content-between align-items-center">
                                <div>
                                   <h6 className="fw-bold mb-0"><a href="#" className="text-decoration-none text-white">Emilly Blunt</a></h6>
                                   <p className="date text-muted extra-small mb-0 opacity-50">December 4, 2024 at 3:12 pm</p>
                                </div>
                                <a href="#" className="btn btn-outline-primary btn-sm rounded-pill px-3 text-uppercase small fw-bold">Reply</a>
                             </div>
                          </div>
                       </div>
                    </div>
                  ))}
               </div>

               {/* Comment Form */}
               <div className="comment-form bg-dark bg-opacity-25 border border-secondary border-opacity-10 p-4 p-md-5 rounded-4 shadow-lg">
                  <h4 className="fw-bold mb-4">Leave a Reply</h4>
                  <form className="form-contact comment_form" action="#" id="commentForm">
                     <div className="row g-3">
                        <div className="col-12">
                           <textarea className="form-control bg-dark bg-opacity-50 text-white border-secondary border-opacity-25" name="comment" id="comment" rows="6" placeholder="Write Comment"></textarea>
                        </div>
                        <div className="col-md-6">
                           <input className="form-control bg-dark bg-opacity-50 text-white border-secondary border-opacity-25" name="name" id="name" type="text" placeholder="Name" />
                        </div>
                        <div className="col-md-6">
                           <input className="form-control bg-dark bg-opacity-50 text-white border-secondary border-opacity-25" name="email" id="email" type="email" placeholder="Email" />
                        </div>
                        <div className="col-12 text-end">
                           <button type="submit" className="btn btn-primary rounded-pill px-5 py-3 fw-bold shadow-lg">Post Comment</button>
                        </div>
                     </div>
                  </form>
               </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
               <div className="blog_right_sidebar ps-lg-4 text-white">
                  <aside className="single_sidebar_widget search_widget mb-5 p-4 bg-dark bg-opacity-25 border border-secondary border-opacity-10 rounded-4">
                     <h4 className="fw-bold mb-3">Search</h4>
                     <div className="input-group">
                        <input type="text" className="form-control bg-dark text-white border-secondary border-opacity-25" placeholder="Search Keyword" />
                        <button className="btn btn-primary px-3" type="button"><i className="fas fa-search"></i></button>
                     </div>
                  </aside>

                  <aside className="single_sidebar_widget post_category_widget mb-5 p-4 bg-dark bg-opacity-25 border border-secondary border-opacity-10 rounded-4">
                     <h4 className="fw-bold mb-4 border-bottom border-secondary border-opacity-25 pb-2">Category</h4>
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

                  <aside className="single_sidebar_widget popular_post_widget mb-5 p-4 bg-dark bg-opacity-25 border border-secondary border-opacity-10 rounded-4">
                     <h3 className="fw-bold mb-4 border-bottom border-secondary border-opacity-25 pb-2">Recent Post</h3>
                     {[1, 2, 3].map((i) => (
                        <div key={i} className="media post_item d-flex gap-3 mb-4">
                           <img src={`https://images.unsplash.com/photo-1512690199101-8d818eda404e?q=80&w=150&auto=format&fit=crop`} alt="Post" width="80" height="80" className="rounded-3 object-fit-cover shadow-lg" />
                           <div className="media-body">
                              <a href="#" className="text-decoration-none text-white"><h6 className="fw-bold mb-1">From life was you fish...</h6></a>
                              <p className="text-muted extra-small mb-0 opacity-50">January 12, 2024</p>
                           </div>
                        </div>
                     ))}
                  </aside>

                  <aside className="single_sidebar_widget tag_cloud_widget p-4 bg-dark bg-opacity-25 border border-secondary border-opacity-10 rounded-4">
                     <h4 className="fw-bold mb-4 border-bottom border-secondary border-opacity-25 pb-2">Tag Clouds</h4>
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
    </div>
  );
};

export default SingleBlogPage;
