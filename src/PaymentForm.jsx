const PaymentForm = () => {
    return (
        <div className="bg-gray-300 w-full h-full py-50 flex justify-center items-center">
           <div className="bg-white py-4.5 px-2.5 rounded-3xl min-w-90 shadow-2xl">
            <div className="w-12 bg-gray-200 min-h-3 mx-auto mb-5 rounded-xl" />
                <div className="flex items-center gap-1 mb-2">
                    <img src="/src/images/arrow-left-gray.png" alt="arrow-left-gray" className="w-5 h-5" />
                    <span className="text-gray-400 text-sm font-medium">Back</span>
                </div>
                <h1 className="text-black font-medium text-2xl mb-4">Order - 2123442</h1>
                <div className="flex items-center gap-1 mb-2">
                    <span className="text-gray-400 text-sm font-medium">Order date:</span>
                    <span className="text-black text-sm font-medium">Nov 29,2024</span>
                    <span className="text-gray-400 text-sm font-medium">|</span>
                    <img src="/src/images/delivery.png" alt="delivery" className="w-5 h-5" />
                    <span className="text-green-500 text-sm font-medium">Delivery: Nov 31,2024</span>
                </div>
                <div className="w-full h-0.5 bg-gray-100 mb-5 mt-5" />
                <div className="rounded-lg py-3 px-3 border-gray-100 border-2">
                    <div className="flex items-center gap-2 mb-2">
                        <img src="/src/images/logistics.png" alt="logistics" className="w-5 h-5" />
                        <span className="text-black text-sm font-bold">Processing</span>
                        <span className="text-black text-sm font-bold ml-auto">40%</span>  
                    </div>
                    <div className="col-span-5">
                        <div className="w-full h-1 mt-4 flex gap-1">
                            <div className="w-1/5 h-full bg-green-500 rounded-2xl"></div>
                            <div className="w-1/5 h-full bg-green-500 rounded-2xl"></div>
                            <div className="w-1/5 h-full bg-orange-400 rounded-2xl"></div>
                            <div className="w-1/5 h-full bg-gray-200 rounded-2xl"></div>
                            <div className="w-1/5 h-full bg-gray-200 rounded-2xl"></div>
                        </div>
                    </div>
                </div>
                <div className="bg-gray-100 rounded-lg border-2 border-gray-100 mt-5">
                    <div className="rounded-lg py-3 px-3 bg-white border-2 ">
                        <div className="flex justify-between gap-1 mb-2">
                            <div className="p-2 rounded-lg relative">
                                    <div className="absolute top-0 right-0 bg-gray-100 w-full h-full rounded-md" />
                                    <img src="https://www.vhv.rs/dpng/d/115-1159410_gaming-pc-mouse-transparent-background-gaming-mouse-transparent.png" alt="logistics" className="w-15 relative h-15" />
                            </div>
                            <div className="flex flex-col gap-1">
                                    <h5 className="text-black text-xl font-bold">MX Master 3S</h5>
                                    <div className="flex items-center gap-2">
                                        <span className="text-gray-400 text-sm font-medium">Color:</span>
                                        <span className="text-black text-sm font-medium">Black</span>
                                        <span className="text-gray-400 text-sm font-medium">|</span>
                                        <span className="text-gray-400 text-sm font-medium">Material:</span>
                                        <span className="text-black text-sm font-medium">Plastic</span>
                                    </div>
                            </div>
                            <img src="/src/images/hot-sale.png" alt="edit" className="w-5 h-5" />
                        </div>
                    </div>
                    <div className="p-3 pb-0">
                        <div className="flex justify-between items-center gap-1 mb-2">
                            <div className="mb-2">
                                <span className="text-gray-400 text-md font-medium">Quantity:</span>
                                <span className="text-black text-md font-medium">1</span>  
                            </div>
                            <div className="mb-2">
                                <span className="text-gray-400 text-xl font-medium line-through">$30,910</span>
                            </div>
                        </div>
                        <div className="flex justify-between items-center gap-1 mb-2">
                            <div className="mb-2 flex items-center gap-1">
                                <img src="/src/images/logistics.png" alt="logistics" className="w-5 h-5" />
                                <span className="text-black text-md font-medium">Aviable Refund</span>  
                            </div>
                            <div>
                                <span className="text-black text-xl font-bold">$25,100</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-5">
                    <div className="flex justify-between items-center gap-1 mb-2">
                        <h4 className="text-black text-xl font-medium">Contact Information</h4>
                        <button className="flex items-center gap-1  rounded-lg py-1 px-3 border-2 border-gray-100">
                            <img src="/src/images/edit.png" alt="edit" className="w-5 h-5" />
                            <span className="text-black text-md font-medium">Edit</span>
                        </button>
                    </div>
                    <div className="flex flex-col gap-2 mt-5 rounded-lg py-3 px-3 border-2 border-gray-100">
                        <div className="flex items-center gap-2">
                            <img src="/src/images/user.png" alt="user" className="w-5 h-5" />
                            <span className="text-gray-400 text-md font-medium">Jason Todd</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <img src="/src/images/bag.png" alt="bag" className="w-5 h-5" />
                            <span className="text-gray-400 text-md font-medium">1 Order</span>
                        </div>
                    </div>
                </div>
                <div className="flex justify-between items-center gap-1 mb-2 mt-5">
                    <h4 className="text-gray-600 text-xl font-medium">Customer</h4>
                    <button className="flex items-center gap-1  rounded-lg py-1 px-3 border-2 border-gray-100">
                        <img src="/src/images/edit.png" alt="edit" className="w-5 h-5" />
                        <span className="text-black text-md font-medium">Edit</span>
                    </button>
                </div>
                <button className="w-full bg-gray-800 text-white py-2 rounded-lg">Download Invoice</button>
           </div>
        </div>
    )
}

export default PaymentForm