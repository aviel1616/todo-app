export function ConfirmModal({ message, onConfirm, onCancel }) {
    return (
        <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center"
            onClick={onCancel}
        >
            <div
                className="bg-white rounded-md p-6 shadow-lg max-w-sm w-full"
                onClick={(e) => e.stopPropagation()}
            >
                <p className="text-lg mb-4">{message}</p>
                <div className="flex justify-end gap-2">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="px-4 py-2 rounded-md bg-gray-200 cursor-pointer hover:bg-gray-300"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        className="px-4 py-2 rounded-md bg-red-600 text-white cursor-pointer hover:bg-red-700"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    )
}
