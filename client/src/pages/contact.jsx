import React, { useState } from "react";
import styled from "styled-components";
import TextInput from "../components/TextInput";
import Button from "../components/Button";
import { useDispatch } from "react-redux";
import { openSnackbar } from "../redux/reducers/snackbarSlice";
import { 
  PhoneRounded, 
  EmailRounded, 
  LocationOnRounded, 
  AccessTimeFilledRounded 
} from "@mui/icons-material";

const Wrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  background-color: ${({ theme }) => theme.bg};
  min-height: 100vh;
`;

const Container = styled.div`
  width: 100%;
  max-width: 1200px;
  padding: 40px 24px 80px 24px;
  display: flex;
  flex-direction: column;
  gap: 40px;
`;

const Header = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
  margin-bottom: 20px;
`;

const Title = styled.h1`
  margin: 0;
  color: ${({ theme }) => theme.text_primary};
  font-size: 36px;
  font-weight: 700;
`;

const Subtitle = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.text_secondary};
  font-size: 18px;
  max-width: 600px;
  line-height: 1.5;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 32px;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.text_secondary + 20};
  border-radius: 24px;
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.05);
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 16px 32px rgba(0, 0, 0, 0.08);
  }

  @media (max-width: 600px) {
    padding: 24px;
  }
`;

const SectionTitle = styled.h3`
  margin: 0 0 8px 0;
  font-size: 22px;
  color: ${({ theme }) => theme.text_primary};
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid ${({ theme }) => theme.text_secondary + 10};
  &:last-child {
    border-bottom: none;
  }
`;

const InfoIconBox = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: ${({ theme }) => theme.primary + 15};
  color: ${({ theme }) => theme.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
`;

const InfoText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const InfoLabel = styled.span`
  color: ${({ theme }) => theme.text_secondary};
  font-size: 13px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const InfoValue = styled.span`
  color: ${({ theme }) => theme.text_primary};
  font-weight: 600;
  font-size: 16px;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 0;
  }
`;

const Iframe = styled.iframe`
  width: 100%;
  height: 250px;
  border: 0;
  border-radius: 16px;
  margin-top: 10px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
`;

const ContactPage = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) {
      dispatch(
        openSnackbar({
          message: "Please fill in name, email and message.",
          severity: "warning",
        })
      );
      return;
    }
    dispatch(
      openSnackbar({ message: "Message sent! We will contact you soon.", severity: "success" })
    );
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <Wrapper>
      <Container>
        <Header>
          <Title>Contact Us</Title>
          <Subtitle>
            Have questions or feedback? We'd love to hear from you. Fill out the form below or visit us at our store.
          </Subtitle>
        </Header>

        <Grid>
          {/* Left Side: Contact Form */}
          <Card>
            <SectionTitle>Send us a Message</SectionTitle>
            <FormRow>
              <TextInput
                label="Your Name"
                placeholder="Gihan Kanishka"
                name="name"
                value={formData.name}
                handelChange={handleChange}
              />
              <TextInput
                label="Email Address"
                placeholder="you@example.com"
                name="email"
                value={formData.email}
                handelChange={handleChange}
              />
            </FormRow>
            <FormRow>
              <TextInput
                label="Phone Number"
                placeholder="(+94) 77 123 4567"
                name="phone"
                value={formData.phone}
                handelChange={handleChange}
              />
              <TextInput
                label="Subject"
                placeholder="Order Inquiry / Feedback"
                name="subject"
                value={formData.subject}
                handelChange={handleChange}
              />
            </FormRow>
            <TextInput
              label="Message"
              placeholder="How can we help you today?"
              name="message"
              value={formData.message}
              textArea
              rows={6}
              handelChange={handleChange}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
              <Button text="Send Message" onClick={handleSubmit} />
            </div>
          </Card>

          {/* Right Side: Contact Info & Map */}
          <Card>
            <SectionTitle>Contact Information</SectionTitle>
            
            <InfoRow>
              <InfoIconBox><PhoneRounded /></InfoIconBox>
              <InfoText>
                <InfoLabel>Phone</InfoLabel>
                <InfoValue>+94 91 2260419</InfoValue>
              </InfoText>
            </InfoRow>

            <InfoRow>
              <InfoIconBox><EmailRounded /></InfoIconBox>
              <InfoText>
                <InfoLabel>Email</InfoLabel>
                <InfoValue>bbmart@gmail.com</InfoValue>
              </InfoText>
            </InfoRow>

            <InfoRow>
              <InfoIconBox><LocationOnRounded /></InfoIconBox>
              <InfoText>
                <InfoLabel>Address</InfoLabel>
                <InfoValue>Millwaththa, Batapola, Sri Lanka</InfoValue>
              </InfoText>
            </InfoRow>

            <InfoRow>
              <InfoIconBox><AccessTimeFilledRounded /></InfoIconBox>
              <InfoText>
                <InfoLabel>Working Hours</InfoLabel>
                <InfoValue>Mon – Sun, 9:00 AM – 6:00 PM</InfoValue>
              </InfoText>
            </InfoRow>

            {/* Google Map centered on Batapola */}
            <Iframe
              title="bbmart-location"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31704.383184657153!2d80.09819865!3d6.21262965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae181f081436e4f%3A0x600c355827361517!2sBatapola!5e0!3m2!1sen!2slk!4v1703600000000!5m2!1sen!2slk"
            />
          </Card>
        </Grid>
      </Container>
    </Wrapper>
  );
};

export default ContactPage;