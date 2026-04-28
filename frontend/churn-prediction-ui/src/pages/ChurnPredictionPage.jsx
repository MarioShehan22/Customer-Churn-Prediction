import { useState } from "react";
import axios from "axios";
import {
  Box,
  Button,
  Card,
  Heading,
  Input,
  Text,
  Badge,
  Spinner,
  Stack,
  SimpleGrid,
} from "@chakra-ui/react";

const ChurnPredictionPage = () => {
  const [formData, setFormData] = useState({
    n_invoices: "",
    total_spend: "",
    avg_basket_size: "",
    n_products: "",
  });

  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPrediction(null);
    setMessage("");

    try {
      const payload = {
        n_invoices: Number(formData.n_invoices),
        total_spend: Number(formData.total_spend),
        avg_basket_size: Number(formData.avg_basket_size),
        n_products: Number(formData.n_products),
      };

      const response = await axios.post(
        "http://localhost:5000/api/churn/predict",
        payload
      );

      setPrediction(response.data.prediction);
      setMessage("Prediction successful");
    } catch (error) {
      setMessage(error.response?.data?.error || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box minH="100vh" bg="gray.100" display="flex" alignItems="center" justifyContent="center" p={6}>
      <Card.Root w="100%" maxW="3xl" borderRadius="2xl" shadow="xl">
        <Card.Body p={8}>
          <Stack gap={6}>
            <Box textAlign="center">
              <Heading size="lg">Customer Churn Prediction</Heading>
              <Text color="gray.500" mt={2}>
                Predict whether a customer is likely to churn using ML model
              </Text>
            </Box>

            {message && (
              <Text textAlign="center" color="blue.600" fontWeight="medium">
                {message}
              </Text>
            )}

            <form onSubmit={handlePredict}>
              <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
                <Box>
                  <Text mb={2} fontWeight="medium">Number of Invoices</Text>
                  <Input
                    type="number"
                    name="n_invoices"
                    value={formData.n_invoices}
                    onChange={handleChange}
                    placeholder="Example: 3"
                    required
                  />
                </Box>

                <Box>
                  <Text mb={2} fontWeight="medium">Total Spend</Text>
                  <Input
                    type="number"
                    name="total_spend"
                    value={formData.total_spend}
                    onChange={handleChange}
                    placeholder="Example: 25000"
                    required
                  />
                </Box>

                <Box>
                  <Text mb={2} fontWeight="medium">Average Basket Size</Text>
                  <Input
                    type="number"
                    step="0.1"
                    name="avg_basket_size"
                    value={formData.avg_basket_size}
                    onChange={handleChange}
                    placeholder="Example: 4.5"
                    required
                  />
                </Box>

                <Box>
                  <Text mb={2} fontWeight="medium">Number of Products</Text>
                  <Input
                    type="number"
                    name="n_products"
                    value={formData.n_products}
                    onChange={handleChange}
                    placeholder="Example: 12"
                    required
                  />
                </Box>

                <Box gridColumn={{ base: "span 1", md: "span 2" }}>
                  <Button
                    type="submit"
                    colorPalette="blue"
                    w="100%"
                    size="lg"
                    disabled={loading}
                  >
                    {loading ? <Spinner size="sm" /> : "Predict Churn"}
                  </Button>
                </Box>
              </SimpleGrid>
            </form>

            {prediction && (
              <Box p={6} borderRadius="xl" bg="gray.50" borderWidth="1px" textAlign="center">
                <Text fontSize="lg" fontWeight="semibold" mb={3}>
                  Prediction Result
                </Text>

                <Badge
                  colorPalette={prediction.status === "Churned" ? "red" : "green"}
                  fontSize="lg"
                  px={4}
                  py={2}
                  borderRadius="lg"
                >
                  {prediction.status}
                </Badge>

                <Text mt={4} color="gray.600">
                  Churn Value: <strong>{prediction.churn}</strong>
                </Text>

                <Text
                  mt={3}
                  color={prediction.status === "Churned" ? "red.600" : "green.600"}
                >
                  {prediction.status === "Churned"
                    ? "This customer may leave. Consider sending discounts or loyalty offers."
                    : "This customer looks active. Continue engagement and product recommendations."}
                </Text>
              </Box>
            )}
          </Stack>
        </Card.Body>
      </Card.Root>
    </Box>
  );
};

export default ChurnPredictionPage;