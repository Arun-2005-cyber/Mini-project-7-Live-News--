import React, { Component } from 'react'

export default class NewsItems extends Component {
  render() {
    // Destructuring props
    let { title, description, link, linkUrl, author, source, date } = this.props;

    return (
      <div className="container my-3">
        <div className="card position-relative">
          {/* Image */}
          <img
            src={link}
            alt="Not found"
            className="card-img-top"
            style={{ height: '200px', objectFit: 'cover' }}
          />

          {/* Source Badge */}
          <span
            className="badge rounded-pill bg-danger text-light"
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              zIndex: 1
            }}
          >
            {source ? source : "Unknown"}
          </span>

          {/* Card Body */}
          <div className="card-body border border-primary">
            {/* Title */}
            <h5 className="card-title text-success">
              {title ? title.slice(0, 50) + (title.length > 50 ? '...' : '') : "No Title"}
            </h5>

            {/* Description */}
            <p className="card-text">
              {description ? description.slice(0, 200) + (description.length > 200 ? '...' : '') : "No description found"}
            </p>

            {/* Author & Date */}
            <p className="card-text"><small className="text-muted">By: {author ? author : "Anonymous"}</small></p>
            <p className="card-text"><small className="text-muted">Published at: {date ? new Date(date).toLocaleString() : "Date not found"}</small></p>

            {/* Read More Button */}
            <a href={linkUrl ? linkUrl : "#"} target="_blank" rel="noopener noreferrer" className="btn btn-danger">
              Read More
            </a>
          </div>
        </div>
      </div>
    );
  }
}
