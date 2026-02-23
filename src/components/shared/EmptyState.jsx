export default function EmptyState({
  title = "No Data Found",
  description = "There is nothing to display here.",
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <h2 className="text-2xl font-semibold title-font mb-2">{title}</h2>

      <p className="text-gray-500 mb-6 max-w-md">{description}</p>

      {actionLabel && (
        <button onClick={onAction} className="btn-primary">
          {actionLabel}
        </button>
      )}
    </div>
  );
}

// USAGE EXAMPLE:

// {
//     items.length === 0 && (
//         <EmptyState
//             title="No Auctions Available"
//             description="There are currently no live auctions."
//         />
//     )
// }
