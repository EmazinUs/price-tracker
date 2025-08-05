"use client"
import { scrapeAndStoreProduct } from '@/lib/actions';
import { FormEvent, useState } from 'react';

const isValidAmazonLink = (url: string) => {
    try {
        const parsedURL = new URL(url);
        const hostname = parsedURL.hostname;

        if (
            hostname.includes('amazon.com') ||
            hostname.includes('amazon.') ||
            hostname.endsWith('amazon')
        ) {
            return true;
        }

    } catch (error) {
        return false;
    }
    return false;
}

const SearchBar = () => {

    const [SearchPrompt, setSearchPrompt] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const isValidLink = isValidAmazonLink(SearchPrompt);
        // alert(isValidLink ? 'Valid Link' : 'Invalid Link');
        if (!isValidLink) return alert('Please provide a valid Link');

        try {
            setLoading(true);

            // scrape the product page 
            const product = await scrapeAndStoreProduct(SearchPrompt);

        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }

    }

    return (
        <form
            className="flex flex-wrap gap-4 mt-12"
            onSubmit={handleSubmit}
        >
            <input type="text"
                value={SearchPrompt}
                onChange={(e) => setSearchPrompt(e.target.value)}
                placeholder="Enter Product Link"
                className="searchbar-input"
            />
            <button
                type="submit"
                className="searchbar-btn"
                disabled={SearchPrompt === ''}
            >
                {loading ? 'Loading...' : 'Search'}
            </button>

        </form>
    )
}

export default SearchBar