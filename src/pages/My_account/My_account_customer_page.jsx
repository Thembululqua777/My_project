import Footer from "../Footer_and_header/Footer"
import Header from "../Footer_and_header/Header"
import My_account_customer from "./Resources/My_account_customer"
import My_account_shipper from "./Resources/My_account_shipper"
import My_account_vendor from "./Resources/My_account_vendor"

function My_account_customer_page() {
    return (
        <>
            <Header></Header>
            <My_account_customer></My_account_customer>
            <Footer></Footer>
        </>
    )
}

export default My_account_customer_page