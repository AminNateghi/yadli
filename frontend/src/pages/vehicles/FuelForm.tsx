import React from 'react';
import { Col, Form, Input, InputNumber, Row, Space } from 'antd';
import { useParams } from 'react-router';

export const FuelForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEditMode = !!id;

  return (
    <>
      <Form
        layout='vertical'
        requiredMark={false}
        // labelCol={{ xs: { span: 6 }, sm: { span: 6 } }}
        // wrapperCol={{ xs: { span: 18 }, sm: { span: 18 } }}
      >
        <Row gutter={10}>
          <Col span={12}>
            <Form.Item label='1'>
              <Input
                placeholder='Odometer'
                suffix='KM'
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label='1'>
              <Input
                placeholder='Liter'
                suffix='L'
              />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={10}>
          <Col span={12}>
            <Form.Item label='1'>
              <InputNumber
                min={1}
                max={2000}
                placeholder='Price per Liter'
                suffix='$'
                style={{width: '100%'}}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label='1'>
              <Input placeholder='Liter' />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={10}>
          <Col span={12}>
            <Form.Item label='1'>
              <Input placeholder='Odometer' />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label='1'>
              <Input placeholder='Liter' />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </>
  );
};
