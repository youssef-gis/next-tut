export default function NewsItemPage({ params }: { params: { slug: string } }) {
  return (
    <div>
      <h1>News Item News: {params.slug}</h1>
    </div>
  );
}
