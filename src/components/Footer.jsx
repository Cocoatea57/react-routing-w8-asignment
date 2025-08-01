import React from 'react'

function Footer() {
  return (
    <div>
        <footer className="bg-gray-800 text-white p-4 mt-10 shadow-lg">
        <div className="container mx-auto text-center">
            <p className="text-sm">© 2025 Mobile Store. All rights reserved.</p>
            <p className="text-sm">Follow us on social media for updates!</p>
            <div className="flex justify-center mt-2">
                <a href="https://www.facebook.com" className="text-white mx-2">Facebook</a>
                <a href="https://www.twitter.com" className="text-white mx-2">Twitter</a>
                <a href="https://www.instagram.com" className="text-white mx-2">Instagram</a>
            </div>
        </div>
        </footer>
    </div>
  )
}

export default Footer