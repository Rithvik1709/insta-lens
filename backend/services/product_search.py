import aiohttp
from typing import List, Dict
import json


class ProductSearcher:
    def __init__(self, google_api_key: str, cse_id: str):
        self.api_key = google_api_key
        self.cse_id = cse_id
        self.base_url = "https://www.googleapis.com/customsearch/v1"
    
    async def find_products(self, search_query: str, num_results: int = 10) -> List[Dict]:
        products = []
        
        try:
            enhanced_query = f"{search_query} buy online shop"
            
            params = {
                'key': self.api_key,
                'cx': self.cse_id,
                'q': enhanced_query,
                'num': num_results,
                'searchType': 'image',
                'safe': 'active'
            }
            
            async with aiohttp.ClientSession() as session:
                async with session.get(self.base_url, params=params) as response:
                    if response.status == 200:
                        data = await response.json()
                        
                        for item in data.get('items', []):
                            product = {
                                'title': item.get('title', 'Unknown Product'),
                                'link': item.get('image', {}).get('contextLink', item.get('link', '')),
                                'image': item.get('link', ''),
                                'snippet': item.get('snippet', ''),
                                'source': self._extract_domain(item.get('displayLink', ''))
                            }
                            products.append(product)
                    else:
                        print(f"Search API error: {response.status}")
            
            shopping_results = await self._search_shopping(search_query)
            products.extend(shopping_results)
            
            return products[:num_results]
            
        except Exception as e:
            print(f"Product search error: {str(e)}")
            return self._get_fallback_results(search_query)
    
    async def _search_shopping(self, query: str) -> List[Dict]:
        try:
            params = {
                'key': self.api_key,
                'cx': self.cse_id,
                'q': query,
                'num': 5,
            }
            
            products = []
            
            async with aiohttp.ClientSession() as session:
                async with session.get(self.base_url, params=params) as response:
                    if response.status == 200:
                        data = await response.json()
                        
                        for item in data.get('items', []):
                            if 'pagemap' in item and 'product' in item['pagemap']:
                                product_data = item['pagemap']['product'][0]
                                product = {
                                    'title': product_data.get('name', item.get('title', '')),
                                    'link': item.get('link', ''),
                                    'image': product_data.get('image', ''),
                                    'price': product_data.get('price', None),
                                    'source': self._extract_domain(item.get('displayLink', ''))
                                }
                                products.append(product)
            
            return products
            
        except Exception as e:
            print(f"Shopping search error: {str(e)}")
            return []
    
    def _extract_domain(self, url: str) -> str:
        try:
            from urllib.parse import urlparse
            domain = urlparse(url).netloc
            return domain.replace('www.', '')
        except:
            return url
    
    def _get_fallback_results(self, query: str) -> List[Dict]:
        return [
            {
                'title': f'Search for "{query}" on Amazon',
                'link': f'https://www.amazon.com/s?k={query.replace(" ", "+")}',
                'image': '',
                'source': 'Amazon'
            },
            {
                'title': f'Search for "{query}" on Google Shopping',
                'link': f'https://www.google.com/search?tbm=shop&q={query.replace(" ", "+")}',
                'image': '',
                'source': 'Google Shopping'
            }
        ]
