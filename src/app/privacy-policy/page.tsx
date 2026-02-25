import PageHeader from '@/components/PageHeader'
import Container from '@/components/ui/container'
import Typography from '@/components/ui/typography'
import Link from 'next/link'

export default function PrivacyPolicyPage() {
  return (
    <Container>
      <section className="flex justify-center pb-20 md:mx-24 md:pb-28 xl:mx-64">
        <div className="max-w-[760px]">
          <PageHeader title="Privacy Policy" />

          <Typography variant="bodyMd" className="text-gray-400">
            Last Updated: February 10, 2026
          </Typography>

          <Typography variant="bodyMd" className="mt-10 text-gray-300">
            Empwr Global Sdn. Bhd. (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates
            www.empwr.asia. This policy outlines how we handle your personal information in
            compliance with the Malaysian Personal Data Protection Act (PDPA) 2010.
          </Typography>

          <div className="mt-12 space-y-12">
            <div>
              <Typography variant="bodyMd" weight="semibold" className="text-white">
                Information Collection
              </Typography>

              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                We only collect one piece of personal data: your email address.
              </Typography>

              <ul className="mt-2 list-disc pl-5 text-gray-300">
                <li className="mt-1">
                  <Typography variant="bodyMd">
                    This information is only collected when you voluntarily sign up for our
                    newsletter.
                  </Typography>
                </li>
                <li className="mt-1">
                  <Typography variant="bodyMd">
                    We do not use cookies to track personally identifiable information without your
                    consent.
                  </Typography>
                </li>
              </ul>
            </div>

            <div>
              <Typography variant="bodyMd" weight="semibold" className="text-white">
                Purpose of Processing
              </Typography>

              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                Your email address is processed solely for the following purposes:
              </Typography>

              <ul className="mt-2 list-disc pl-5 text-gray-300">
                <li className="mt-1">
                  <Typography variant="bodyMd">
                    To send you our company newsletter and updates.
                  </Typography>
                </li>
                <li className="mt-1">
                  <Typography variant="bodyMd">
                    To respond to inquiries or feedback you send to us.
                  </Typography>
                </li>
                <li className="mt-1">
                  <Typography variant="bodyMd">
                    To improve our website content based on user interest.
                  </Typography>
                </li>
              </ul>
            </div>

            <div>
              <Typography variant="bodyMd" weight="semibold" className="text-white">
                Disclosure of Data
              </Typography>
              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                We respect your privacy. Empwr Global Sdn. Bhd. does not sell, rent, or trade your
                email address to third parties. We may only share your email with trusted service
                providers (like Mailchimp or similar email platforms) strictly for the purpose of
                delivering our emails to you.
              </Typography>
            </div>

            <div>
              <Typography variant="bodyMd" weight="semibold" className="text-white">
                Data Security
              </Typography>
              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                We implement appropriate technical and organizational measures to protect your email
                address from unauthorized access, accidental loss, or destruction.
              </Typography>
            </div>

            <div>
              <Typography variant="bodyMd" weight="semibold" className="text-white">
                Your Rights (Access and Correction)
              </Typography>

              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                Under the PDPA, you have the right to:
              </Typography>

              <div className="mt-2 space-y-1 text-gray-300">
                <Typography variant="bodyMd">
                  Withdraw Consent: You can unsubscribe at any time via the link in our emails.
                </Typography>
                <Typography variant="bodyMd">
                  Access &amp; Correct: You may request to see what data we hold or ask for a
                  correction by contacting us at{' '}
                  <Link
                    href="mailto:connect@empwr.asia"
                    className="text-primary underline underline-offset-2"
                  >
                    connect@empwr.asia
                  </Link>
                </Typography>
                <Typography variant="bodyMd">
                  Limit Processing: You can request that we stop using your email for marketing
                  purposes while still keeping it for other essential communications.
                </Typography>
              </div>
            </div>

            <div>
              <Typography variant="bodyMd" weight="semibold" className="text-white">
                Retention of Data
              </Typography>
              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                We will keep your email address only for as long as you remain a subscriber. If you
                unsubscribe, we will delete your information from our active mailing lists within a
                reasonable timeframe.
              </Typography>
            </div>

            <div>
              <Typography variant="bodyMd" weight="semibold" className="text-white">
                Contact Us
              </Typography>
              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                If you have any questions regarding this Privacy Policy or wish to exercise your
                rights under the PDPA, please contact our Data Protection representative at Empwr
                Global Sdn. Bhd.
              </Typography>

              <Typography variant="bodyMd" className="mt-6 text-gray-300">
                Email:{' '}
                <Link
                  href="mailto:connect@empwr.asia"
                  className="text-primary underline underline-offset-2"
                >
                  connect@empwr.asia
                </Link>
              </Typography>

              <Typography variant="bodyMd" className="mt-6 text-gray-300">
                Common Ground Jaya One
              </Typography>
              <Typography variant="bodyMd" className="mt-3 text-gray-300">
                G.016, Java One, The Square, 72A, Jln Profesor Diraja Ungku Aziz, Seksyen 13, 46200
                Petaling Jaya, Selangor
              </Typography>
            </div>
          </div>
        </div>
      </section>
    </Container>
  )
}
