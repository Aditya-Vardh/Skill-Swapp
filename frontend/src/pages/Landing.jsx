import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Users, BookOpen, Zap, Shield, TrendingUp, MessageSquare } from "lucide-react";
import styles from "./Landing.module.css";

export const Landing = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // If user is already logged in, redirect to dashboard
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate]);

  return (
    <div className={styles.landing}>
      {/* Navigation */}
      <nav className={styles.navbar}>
        <div className={styles.navContent}>
          <h1 className={styles.logo}>SwapSkill</h1>
          <button 
            className={styles.loginBtn}
            onClick={() => navigate("/login")}
          >
            Sign In
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h2 className={styles.heroTitle}>
            Exchange Skills, Expand Knowledge
          </h2>
          <p className={styles.heroSubtitle}>
            Connect with peers and trade skills you know for skills you want to learn
          </p>
          <button
            className={styles.ctaBtn}
            onClick={() => navigate("/register")}
          >
            Get Started
          </button>
        </div>
        <div className={styles.heroEmoji}>
          <span className={styles.emoji}>🚀</span>
        </div>
      </section>

      {/* Problem Statement Section */}
      <section className={styles.problemStatement}>
        <div className={styles.problemContent}>
          <h2 className={styles.sectionTitle}>The Challenge</h2>
          <p className={styles.problemText}>
            Today's learners possess diverse skills spanning technology, creative arts, 
            communications, and more. Yet discovering peers who can teach what you want to 
            learn—in exchange for skills you already have—remains fragmented and inefficient. 
            Most skill-sharing happens casually through personal networks, limiting access and 
            exposure. <strong>SwapSkill bridges this gap</strong> by creating a structured, 
            peer-to-peer learning ecosystem where knowledge exchange becomes seamless, 
            intentional, and mutually beneficial.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <h2 className={styles.sectionTitle}>Why SwapSkill?</h2>
        <div className={styles.featureGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <Users size={32} />
            </div>
            <h3>Connect with Peers</h3>
            <p>Find students with complementary skills and interests</p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <BookOpen size={32} />
            </div>
            <h3>Learn Anything</h3>
            <p>Access diverse skills from programming to design, music to business</p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <MessageSquare size={32} />
            </div>
            <h3>Chat & Collaborate</h3>
            <p>Communicate directly with connected peers after agreement</p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <Zap size={32} />
            </div>
            <h3>Instant Connections</h3>
            <p>Quick skill matching and instant request notifications</p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <Shield size={32} />
            </div>
            <h3>Safe & Secure</h3>
            <p>Email visibility only after confirming skill exchange</p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <TrendingUp size={32} />
            </div>
            <h3>Categorized Skills</h3>
            <p>Browse skills by category from 20+ predefined categories</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className={styles.howWorks}>
        <h2 className={styles.sectionTitle}>How It Works</h2>
        <div className={styles.stepsContainer}>
          <div className={styles.step}>
            <div className={styles.stepNumber}>1</div>
            <h3>Sign Up</h3>
            <p>Create your profile and list skills you can teach</p>
            <span className={styles.stepEmoji}>📝</span>
          </div>

          <div className={styles.arrow}>→</div>

          <div className={styles.step}>
            <div className={styles.stepNumber}>2</div>
            <h3>Discover</h3>
            <p>Browse peers and find skills you want to learn</p>
            <span className={styles.stepEmoji}>🔍</span>
          </div>

          <div className={styles.arrow}>→</div>

          <div className={styles.step}>
            <div className={styles.stepNumber}>3</div>
            <h3>Connect</h3>
            <p>Send a request to exchange your skills</p>
            <span className={styles.stepEmoji}>🤝</span>
          </div>

          <div className={styles.arrow}>→</div>

          <div className={styles.step}>
            <div className={styles.stepNumber}>4</div>
            <h3>Learn</h3>
            <p>Chat and exchange knowledge</p>
            <span className={styles.stepEmoji}>💡</span>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <h2>Ready to Start Learning?</h2>
        <p>Join thousands of students trading skills and growing together</p>
        <button
          className={styles.ctaBtn}
          onClick={() => navigate("/register")}
        >
          Sign Up Now
        </button>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>&copy; 2024 SwapSkill. All rights reserved.</p>
        <p className={styles.tagline}>Exchange skills, expand knowledge</p>
      </footer>
    </div>
  );
};
