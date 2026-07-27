export type ObservationStatus = 'Active' | 'Pending' | 'Archived' | 'Complete';

type ObservationMetadataProps = {
  identifier: string;
  status: ObservationStatus;
  date: string;
  readingTimeMinutes: number;
  tags?: readonly string[];
};

export function ObservationMetadata({
  identifier,
  status,
  date,
  readingTimeMinutes,
  tags = [],
}: ObservationMetadataProps) {
  return (
    <dl>
      <div>
        <dt>Identifier</dt>
        <dd>{identifier}</dd>
      </div>
      <div>
        <dt>Status</dt>
        <dd>{status}</dd>
      </div>
      <div>
        <dt>Date</dt>
        <dd>
          <time dateTime={date}>{date}</time>
        </dd>
      </div>
      <div>
        <dt>Reading time</dt>
        <dd>{readingTimeMinutes} min read</dd>
      </div>
      {tags.length > 0 ? (
        <div>
          <dt>Technical tags</dt>
          <dd>
            <ul>
              {tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </dd>
        </div>
      ) : null}
    </dl>
  );
}
