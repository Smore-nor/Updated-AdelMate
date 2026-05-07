


import type { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'



export const options: NextAuthOptions = {
    providers: [


        CredentialsProvider({
          
            name: 'Credentials',
        
            credentials: {
              username: { label: "Username", type: "text", placeholder: "user" },
              password: { label: "Password", type: "password", placeholder: "pass" },
              email: { label: "Email", type: "text", placeholder: "e@shop.com" },
            
            },

            async authorize(credentials) {
         
  
                const user1 = 
                      
                    {id: "1", name: "Bakery", password: "pass", email: "e@bakery.com", role: "Sweet Peas Pies & Pastries"};

                    const user2 = 

                    {id: "2", name: "Linda12345", password: "Hayden", email: "lindaadelmann@gmail.com", role: "Linda Adelmann"};

                    const user3 = 

                    {id: "3", name: "Shop3", password: "pass", email: "e@shop3.com", role: "Shop3"};

                    const user4 = 

                    {id: "4", name: "Shop4", password: "pass", email: "e@shop4.com", role: "Shop4"};


            

            if (credentials?.username === user1.name && credentials?.password === user1.password && credentials?.email === user1.email) {
                return user1
            }
         
            if (credentials?.username === user2.name && credentials?.password === user2.password && credentials?.email === user2.email) {
                return user2
            }
            if (credentials?.username === user3.name && credentials?.password === user3.password && credentials?.email === user3.email) {
                return user3
            }

            if (credentials?.username === user4.name && credentials?.password === user4.password && credentials?.email === user4.email) {
                return user4
            }

            else {
                return null
            }


          }
      })


  ],

  secret: process.env.NEXTAUTH_SECRET,  
    
    callbacks: {
    
        async jwt({ token, user }) {
            if (user) token.role = user.role
            return token
        },

        async session({ session, token }) {
            if (session?.user) session.user.role = token.role
            return session
        },

    },
  
        
    }



