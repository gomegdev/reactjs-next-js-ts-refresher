"use client"

import { useState } from 'react'
import Image from 'next/image'

// This interface defines the shape of the data we expect from the GitHub API
// We only list the fields we actually need, not the entire response
interface GitHubUser {
    login: string;
    name: string | null;      // null because some GitHub users don't have a display name
    bio: string | null;       // null because some GitHub users don't have a bio
    avatar_url: string;
    followers: number;
}

export default function GitHubSearch() {

    const [username, setUsername] = useState("")
    const [user, setUser] = useState<GitHubUser | null>(null)  // null means no user fetched yet
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    // async function because we're using await inside
    // this only runs when the user clicks the Search button — not on every keystroke
    async function handleSearch() {

        // Guard clause — bail out early if input is empty
        if (!username.trim()) return;

        // Reset state before every new search
        setLoading(true)
        setError("")
        setUser(null)

        try {
            const res = await fetch(`https://api.github.com/users/${username}`)

            // res.ok is false when the server returns 404, 500, etc.
            // fetch() itself doesn't throw on bad status codes, so we do it manually
            if (!res.ok) throw new Error("User not found")

            const data = await res.json()
            setUser(data)

        } catch (err) {
            // If fetch fails OR we threw manually above, we land here
            setError("User not found. Please check the username and try again.")
            setUser(null)

        } finally {
            // finally always runs — whether try succeeded or catch was hit
            // perfect place to turn off loading
            setLoading(false)
        }
    }

    return (
        <>
            <div className='flex flex-col gap-6'>
              <h1 className='text-4xl font-bold text-center'>GitHub Search</h1>

            {/* Input and Search button */}
            <div className='w-full px-4 py-2 rounded-full border border-emerald-500'>
              <div className='flex justify-between items-center gap-4'>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter GitHub username..."
                    className='mr-auto placeholder:text-lg placeholder:font-medium placeholder:text-emerald-400/50 outline-none'
                />
                <button className='bg-emerald-500 border rounded-full text-black px-4.5 py-2.5 outline-none transition-all cursor-pointer hover:text-white hover:bg-transparent hover:border-emerald-500' onClick={handleSearch}>Search</button>
              </div>
            </div>

            {/* Loading state */}
            {loading && <p className='text-lg font-bold text-emerald-500'>Loading...</p>}

            {/* Error state — only shows if error string is not empty */}
            {error && <p>{error}</p>}

            {/* User result — only renders if user is not null */}
            {user && (
                <div className='flex gap-6'>
                    <Image
                        src={user.avatar_url}
                        alt={user.login}
                        width={120}
                        height={120}
                        className='rounded-full'
                    />
                    {/* user.name can be null, so we fall back to user.login */}
                    <div className='flex flex-col justify-center gap-4'>
                      <h2 className='text-2xl text-emerald-500'>{user.name ?? user.login}</h2>

                    {/* Only render bio paragraph if bio exists */}
                    {user.bio && <p className='text-lg font-medium'>{user.bio}</p>}

                    <p className='font-bold'>Followers: {user.followers}</p>
                    </div>
                </div>
            )}
            </div>
        </>
    )
}