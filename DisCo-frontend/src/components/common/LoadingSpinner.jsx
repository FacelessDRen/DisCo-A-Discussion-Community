import React from 'react'
import { Spinner } from 'react-bootstrap'

export const LoadingSpinner = ({ size = 'md', variant = 'primary', centered = false }) => {
  const spinnerClass = centered ? 'd-flex justify-content-center align-items-center' : ''

  return (
    <div className={spinnerClass} style={centered ? { minHeight: '200px' } : {}}>
      <Spinner animation="border" variant={variant} size={size} />
    </div>
  )
}

export const PageLoader = () => (
  <div className="d-flex justify-content-center align-items-center vh-100">
    <div className="text-center">
      <Spinner animation="border" variant="primary" style={{ width: '3rem', height: '3rem' }} />
      <h4 className="mt-3">Loading...</h4>
    </div>
  </div>
)

export const SkeletonLoader = ({ count = 1 }) => {
  const skeletons = Array(count).fill(0)

  return (
    <>
      {skeletons.map((_, index) => (
        <div key={index} className="card mb-3" aria-hidden="true">
          <div className="card-body">
            <div className="d-flex">
              <div className="me-3">
                <div className="placeholder-glow">
                  <div className="placeholder col-2" style={{ width: '40px', height: '80px' }}></div>
                </div>
              </div>
              <div className="flex-grow-1">
                <h5 className="card-title placeholder-glow">
                  <span className="placeholder col-6"></span>
                </h5>
                <p className="card-text placeholder-glow">
                  <span className="placeholder col-7"></span>
                  <span className="placeholder col-4"></span>
                  <span className="placeholder col-4"></span>
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  )
}

export default LoadingSpinner