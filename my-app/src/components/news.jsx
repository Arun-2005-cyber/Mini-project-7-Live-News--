import React, { Component } from 'react';
import Newsitems from './newsitems';
import PropTypes from 'prop-types';
import Spinner from './spinner';

export default class News extends Component {
  static defaultProps = {
    country: "in",
    pageSize: 12,
    category: "general",
  };

  static propTypes = {
    country: PropTypes.string.isRequired,
    pageSize: PropTypes.number.isRequired,
    category: PropTypes.string.isRequired,
  };

  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      page: 1,
      totalResults: 0,
      loading: false   
    };
  }

  componentDidMount() {
    this.fetchNews();
  }

  // 🔁 Function to reuse for API call
  fetchNews = async () => {
    const { page } = this.state;
    const { pageSize } = this.props;

    
  this.setState({ loading: true });
    let url = ` https://newsapi.org/v2/top-headlines?country=us&apiKey=53880b91b86c41da8841cbee83d91bf7`
    let urlData = await fetch(url);
    let parsedData = await urlData.json();

    this.setState({
      articles: parsedData.articles,
      totalResults: parsedData.totalResults,
       loading: false 
    });
  };

  handleNextClick = async () => {
    if (this.state.page + 1 > Math.ceil(this.state.totalResults / this.props.pageSize)) return;
    await this.setState({ page: this.state.page + 1 });
    this.fetchNews();
  };

  handlePrevClick = async () => {
    if (this.state.page <= 1) return;
    await this.setState({ page: this.state.page - 1 });
    this.fetchNews();
  };

  render() {
    return (
      <>
        <h1 className="text-center text-danger mt-2">Star News</h1>
 {this.state.loading && <Spinner />}
        <div className="container">
          <div className="row">
            {this.state.articles && this.state.articles.length > 0 &&
              this.state.articles.map((element) => {
                return (
                  <div className="col-md-4" key={element.url}>
                    <Newsitems
                      title={element.title}
                      description={element.description}
                      author={element.author}
                      link={element.urlToImage}
                      linkUrl={element.url}
                      date={element.publishedAt}
                      source={element.source.name}
                    />
                  </div>
                );
              })}
          </div>

          {/* 🔘 Pagination Buttons */}
          <div className="d-flex justify-content-between my-4">
            <button
              disabled={this.state.page <= 1}
              className="btn btn-dark"
              onClick={this.handlePrevClick}
            >
              &larr; Previous
            </button>

            <button
              disabled={
                this.state.page + 1 > Math.ceil(this.state.totalResults / this.props.pageSize)
              }
              className="btn btn-dark"
              onClick={this.handleNextClick}
            >
              Next &rarr;
            </button>
          </div>
        </div>
      </>
    );
  }
}
