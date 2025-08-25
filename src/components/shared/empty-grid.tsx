export default function EmptyGrid() {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="col-span-full my-8 h-32 w-full flex items-center justify-center">
          <p className="font-medium text-muted-foreground">
            {t('noPostsFound')}
          </p>
        </div>
      </div>
    </div>
  );
}
