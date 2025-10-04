import image from '../assets/news.png'

const NewsItem = ({title,description,src,url}) => {
  // Truncate title and description for clean card display
  const truncatedTitle = title ? title.slice(0, 50) + (title.length > 50 ? '...' : '') : "No Title";
  const defaultDescription = "A magazine that delivers fresh insights and inspiring stories from around the world. Each issue is crafted to inform, engage, and spark new perspectives.";
  const truncatedDescription = description ? description.slice(0, 90) + (description.length > 90 ? '...' : '') : defaultDescription;
  
  return (
    // Corrected class from 'mb3' to 'mb-3' (Bootstrap standard)
    <div className="card bg-dark text-light mb-3 d-inline-block my-3 mx-3 px-2 py-2" style={{maxWidth:"345px"}}>
      
      {/* CORRECTION: The width is set to 100% of the card, and objectFit: "cover" 
        ensures the image fills the 200px height without overflowing or stretching.
      */}
      <img 
        src={src ? src : image} 
        style={{
          height: "200px",
          width: "100%", // Changed from 360px to 100% to fit the card width
          objectFit: "cover" // THIS IS THE KEY FIX for display
        }}
        className="card-img-top" 
        alt={title}
      />
      
      <div className="card-body">
        <h5 className="card-title">{truncatedTitle}</h5>
        <p className="card-text">{truncatedDescription}</p>
        <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Read Full Article</a>
      </div>
    </div>
  )
}

export default NewsItem;