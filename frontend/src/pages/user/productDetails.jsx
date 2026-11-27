function ProductDetails() {
    return(
        <>
         <div>Product Details</div>
         <button onClick={() => Navigate("/marketplace")}>Back to Marketplace</button>
         <br ></br>
         <button onClick={() => Navigate("/requests")}>Purchase Request</button>

         </>
    );
        }
export default ProductDetails;