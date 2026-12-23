import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { Container } from '../ui/Container'

const categories = [
  {
    name: 'Outerwear',
    count: '14 pieces',
    to: '/shop?category=outerwear',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCCnI7chnBTV_xZMdVyoNv1bzmI5swsuqfst7TKzOWg03CEP3TUvZ4Rq1zVibMtf0rjS2kkKtW89MeO29-c9Xo046rLh_VFuw6R8_0TtmCkO6BZuoX2YRDTaVHkt8MQeU9tvW9REhRjpv4XdFKHqVTEaiB6njo0BBi3B4dKM5djg6O3ys2dH_O5-phctznOmJLCCdREXDu_eICLlRVPihvDPV9vF6Koa4iq5_dLpxYQAhHY2TYPKrk',
    alt: 'Architectural camel trench coat',
  },
  {
    name: 'Knitwear',
    count: '18 pieces',
    to: '/shop?category=knitwear',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDQp8I-eEeyjytEa9c_kYTnhUtF-ZFCFh2F8sIe5ELe189J2sKY6CKwK2K3PghFvp3o0MqCsjvq4_ogKdf2MNGYv-OMjhmcYbWrCgxCpbVxd28naNTzbJr84OrYIE0n-F0JmpH6LjgrHajyOn1WUsEMyuo-h80NRRCI3_nozHBaydqkNmKbgdvR-4T9ghOJt_eneHxu-aXe6U0XNUO0fBjmE5sNnalJkG18JYqPixkcletE5P41gg',
    alt: 'Textured oatmeal merino wool knitwear',
  },
  {
    name: 'Accessories',
    count: '22 pieces',
    to: '/shop?category=accessories',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCX8TiPexPlescEPoFtjGBC7MHbh_A0HzAVT8XTCoxR1EU-_wKHBwllaAAbYL7ZLdPheUKnpx7cOHb6CjAdOcB8ihhtqun1hQ0yqc9vaZxaH30X8TKhxXH_FzBtTxQdd9JkfqggPu-2aGkct_3aTYJOGbludsfIhxBRZB4cZ0YBVgGx7sc3Qwi1zX4pZyRnyg9DMEf0oa6sPwgwq-33N9M7aWgP0M4Pl9-OKh_YNqLoCAkJpsaEYVrrQYc',
    alt: 'Structured black leather crossbody bag and sunglasses',
  },
  {
    name: 'Everyday Living',
    count: '11 pieces',
    to: '/shop?category=living',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCtlUXgvKIOLA0YpNsXlNhcjQnqoLGKhSoLJRH6QYky_2DgE_WoLUSbvTslfbY-OEns92Xonen7b58t4y-3O1RB0UYvkTeAolSIJnocZJcnsXs9I4BXo2QtUUfzMunlLiUHzoLuqvJLBbtU7iwi0XrB2BMgh2C6IN6AeB-TTavXkVv3rilY7fnq7CrMyKi2HMNNa0L7wCWOkNAds8P7SksN2W3eSk-Y9gLjA3wGbO8AL71tuK0',
    alt: 'Matte stoneware carafe and brushed steel tray',
  },
]

export function FeaturedCategories() {
  return (
    <Container as="section" id="collections" className="py-12 md:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-on-surface-muted mb-1">
            Curated Departments
          </p>
          <h2 className="font-display text-2xl md:text-4xl font-medium tracking-tight text-on-background">
            Featured Categories
          </h2>
        </div>

        <Link
          to="/shop"
          className="inline-flex items-center gap-1 text-sm font-medium text-on-background border-b border-outline-strong pb-0.5 hover:text-on-surface-muted transition-colors duration-150 self-start sm:self-auto"
        >
          <span>View All Categories</span>
          <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 lg:gap-6 items-stretch">
        {categories.map((category) => (
          <Link
            key={category.name}
            to={category.to}
            className="group bg-surface border border-outline rounded-xs overflow-hidden flex flex-col justify-between hover:border-outline-strong transition-colors duration-150"
          >
            <div className="aspect-[3/4] overflow-hidden bg-surface-container">
              <img
                src={category.image}
                alt={category.alt}
                className="w-full h-full object-cover transition-transform duration-400 ease-out group-hover:scale-[1.03]"
              />
            </div>

            <div className="p-4 flex items-center justify-between border-t border-outline">
              <div>
                <h3 className="font-display text-lg font-medium text-on-surface">
                  {category.name}
                </h3>
                <p className="text-[13px] text-on-surface-muted tabular-nums">
                  {category.count}
                </p>
              </div>
              <ArrowUpRight
                className="w-5 h-5 text-on-surface transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </div>
          </Link>
        ))}
      </div>
    </Container>
  )
}
