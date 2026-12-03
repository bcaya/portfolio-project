import React from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import '../../../public/StylesMain'
import RecordImage from '../components/RecordImage'
import { fetchReleaseData } from './utils'

export default function RecordDetailPage() {
  const { id } = useParams()
  const { state } = useLocation()
  const [result, setResult] = React.useState(null)

  React.useEffect(() => {
    let active = true
    fetchReleaseData(id).then(
      data => { if (active) setResult({ id, data }) },
      error => { if (active) setResult({ id, error }) },
    )
    return () => { active = false }
  }, [id])

  const current = result?.id === id ? result : null
  const detail = current?.data
  const record = state?.recordData ?? detail
  const photos = (detail?.images ?? [])
    .map(image => image.uri || image.uri150 || image.resource_url)
    .filter(Boolean)
  const cover = record?.cover_image || photos[0] || record?.thumb
  const artists = record?.artists?.map(artist => artist.name).join(', ')
  const dateAdded = state?.dateAdded && new Date(state.dateAdded).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <box-l borderWidth="0">
      <box-l borderWidth="0">
        <Link to="/records" className="back-button">&larr; Back to collection</Link>
      </box-l>
      {current?.error && <p role="status">{current.error.message}</p>}
      {!record && !current && <p role="status">Loading release details…</p>}
      {record && (
        <>
          <h1>{artists ? `${artists} - ` : ''}{record.title}</h1>
          {dateAdded && <h5>Added to my collection on {dateAdded}</h5>}
          <sidebar-l sideWidth="18rem">
            <box-l borderWidth="0">
              <frame-l ratio="1:1">
                <RecordImage src={cover} alt={`Cover art for ${record.title}`} loading="eager" />
              </frame-l>
              <h4>Release year: {record.year || 'Unknown'}</h4>
              <ReleaseTags title="Labels" values={record.labels?.map(label => label.name)} />
              <ReleaseTags title="Genres" values={record.genres} />
              <ReleaseTags title="Styles" values={record.styles} />
              <ReleaseTags title="Formats" values={record.formats?.flatMap(format => format.descriptions ?? [])} />
            </box-l>
            <box-l borderWidth="0">
              <h2>Release photos</h2>
              {photos.length > 0 ? (
                <reel-l itemWidth="15rem">
                  {photos.map((url, index) => (
                    <frame-l ratio="1:1" key={`${url}-${index}`}>
                      <RecordImage src={url} alt={`Release photo ${index + 1} for ${record.title}`} />
                    </frame-l>
                  ))}
                </reel-l>
              ) : <p>{current ? 'No release photos available.' : 'Loading release photos…'}</p>}
              <h3>Release notes</h3>
              <p>{detail?.notes || (current ? 'No release notes available.' : 'Loading release notes…')}</p>
            </box-l>
          </sidebar-l>
        </>
      )}
    </box-l>
  )
}

function ReleaseTags({ title, values = [] }) {
  if (values.length === 0) return null
  return (
    <>
      <h3>{title}</h3>
      <cluster-l>{[...new Set(values)].map(value => <span key={value}>{value}</span>)}</cluster-l>
    </>
  )
}
